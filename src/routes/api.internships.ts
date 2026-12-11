import { createFileRoute } from "@tanstack/react-router";

import {
  formatFileSize,
  internshipSchema,
  internshipTrackLabels,
  resumeProblem,
  type InternshipTrackId,
} from "@/lib/internship-schema";

/** Company inboxes that always receive an application, in addition to ADMIN_EMAIL. */
const fallbackRecipients = ["info@prokagno.co.in", "kanprokagno@gmail.com"];

const rateLimitWindowMs = 15 * 60 * 1000;
const rateLimitMax = 4;
const submissionsByAddress = new Map<string, number[]>();

function rateLimited(address: string) {
  const now = Date.now();
  const recent = (submissionsByAddress.get(address) ?? []).filter(
    (stamp) => now - stamp < rateLimitWindowMs,
  );

  if (recent.length >= rateLimitMax) {
    submissionsByAddress.set(address, recent);
    return true;
  }

  recent.push(now);
  submissionsByAddress.set(address, recent);
  return false;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    if (character === "&") return "&amp;";
    if (character === "<") return "&lt;";
    if (character === ">") return "&gt;";
    if (character === '"') return "&quot;";
    return "&#39;";
  });
}

function escapeHtmlBlock(value: string) {
  return escapeHtml(value).replace(/\r?\n/g, "<br />");
}

function safeFileName(name: string, fallback: string) {
  const cleaned = name
    .replace(/[\\/]/g, "-")
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001f\u007f"]/g, "")
    .trim()
    .slice(-120);

  return cleaned.length > 0 ? cleaned : fallback;
}

function field(data: FormData, key: string) {
  const value = data.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function collectRecipients() {
  const recipients = [process.env["ADMIN_EMAIL"], ...fallbackRecipients]
    .filter((address): address is string => Boolean(address && address.includes("@")))
    .map((address) => address.trim());

  const seen = new Set<string>();
  return recipients.filter((address) => {
    const key = address.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export const Route = createFileRoute("/api/internships")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let data: FormData;
        try {
          data = await request.formData();
        } catch {
          return Response.json(
            { error: "Send the application as a form with your resume attached." },
            { status: 400 },
          );
        }

        // Hidden field: only automated clients fill it in.
        if (field(data, "company").length > 0) {
          return Response.json({ success: true, notificationsSent: false }, { status: 201 });
        }

        const address =
          request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
          request.headers.get("x-real-ip") ||
          "unknown";

        if (rateLimited(address)) {
          return Response.json(
            { error: "Too many applications from this connection. Try again in a few minutes." },
            { status: 429 },
          );
        }

        const consent = field(data, "consent");
        if (consent !== "true" && consent !== "on") {
          return Response.json(
            { error: "Please confirm that we may use your details to review your application." },
            { status: 400 },
          );
        }

        const parsed = internshipSchema.safeParse({
          name: field(data, "name"),
          email: field(data, "email"),
          phone: field(data, "phone"),
          college: field(data, "college") || undefined,
          studyYear: field(data, "studyYear") || undefined,
          track: field(data, "track"),
          portfolio: field(data, "portfolio") || undefined,
          message: field(data, "message"),
        });

        if (!parsed.success) {
          return Response.json(
            {
              error:
                "Check your name, email, phone number, track, and note — then try again. The note needs at least a couple of sentences.",
            },
            { status: 400 },
          );
        }

        const resume = data.get("resume");
        if (!(resume instanceof File)) {
          return Response.json(
            { error: "Attach your resume as a PDF, DOC, or DOCX file." },
            { status: 400 },
          );
        }

        const fileError = resumeProblem(resume);
        if (fileError) {
          return Response.json({ error: fileError }, { status: 400 });
        }

        const application = parsed.data;
        const trackLabel = internshipTrackLabels[application.track as InternshipTrackId];
        const resumeName = safeFileName(resume.name, "resume.pdf");
        const resumeSize = formatFileSize(resume.size);
        const headline = `Internship application — ${trackLabel} — ${application.name}`.slice(
          0,
          160,
        );

        const summary = [
          `Track: ${trackLabel}`,
          `Name: ${application.name}`,
          `Email: ${application.email}`,
          `Phone: ${application.phone}`,
          `College: ${application.college ?? "—"}`,
          `Year / programme: ${application.studyYear ?? "—"}`,
          `Portfolio: ${application.portfolio ?? "—"}`,
          `Resume: ${resumeName} (${resumeSize})`,
          "",
          application.message,
        ].join("\n");

        let saved = false;
        let resumeStored = false;
        const url = process.env["SUPABASE_URL"];
        const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
        if (url && key) {
          try {
            const { createPublicDataClient } = await import("@/lib/public-data.server");
            const { saveInternshipApplication } =
              await import("@/lib/internship-applications.server");
            const client = createPublicDataClient(url, key);

            const result = await saveInternshipApplication(
              client,
              {
                track: application.track,
                name: application.name,
                email: application.email,
                phone: application.phone,
                college: application.college,
                studyYear: application.studyYear,
                portfolio: application.portfolio,
                note: application.message,
              },
              { file: resume, name: resumeName, size: resume.size, type: resume.type },
            );

            saved = result.saved;
            resumeStored = Boolean(result.resumePath);

            if (!saved) {
              // Older deployments may not have the applications table yet; keep the summary.
              const { error: fallbackError } = await client.from("contact_submissions").insert({
                name: application.name,
                email: application.email,
                subject: headline,
                message: summary,
              });

              if (fallbackError) {
                console.error("Unable to save an internship summary", fallbackError);
              } else {
                saved = true;
              }
            }
          } catch (error) {
            console.error("Unable to save an internship application", error);
          }
        }

        const savedNote = resumeStored
          ? "Your application and resume are with us."
          : "Your details are with us. To make sure your resume reaches the right person, email it to info@prokagno.co.in.";

        const emailId = process.env["EMAIL_ID"];
        const emailPassword = process.env["EMAIL_PASSWORD"];
        const recipients = collectRecipients();

        if (!emailId || !emailPassword || recipients.length === 0) {
          if (!saved) {
            return Response.json(
              {
                error:
                  "Applications are temporarily unavailable. Please email your resume to info@prokagno.co.in.",
              },
              { status: 503 },
            );
          }

          return Response.json(
            {
              success: true,
              notificationsSent: false,
              resumeStored,
              message: savedNote,
            },
            { status: 201 },
          );
        }

        try {
          const { default: nodemailer } = await import("nodemailer");
          const transporter = nodemailer.createTransport({
            service: "Gmail",
            host: "smtp.gmail.com",
            port: 465,
            secure: true,
            auth: { user: emailId, pass: emailPassword },
          });

          const attachment = {
            filename: resumeName,
            content: Buffer.from(await resume.arrayBuffer()),
            contentType: resume.type || undefined,
          };

          const safe = {
            name: escapeHtml(application.name),
            email: escapeHtml(application.email),
            phone: escapeHtml(application.phone),
            college: escapeHtml(application.college ?? "—"),
            studyYear: escapeHtml(application.studyYear ?? "—"),
            portfolio: escapeHtml(application.portfolio ?? "—"),
            track: escapeHtml(trackLabel),
            message: escapeHtmlBlock(application.message),
            resume: escapeHtml(`${resumeName} (${resumeSize})`),
          };

          await Promise.all([
            transporter.sendMail({
              from: emailId,
              to: recipients.join(", "),
              replyTo: application.email,
              subject: headline,
              text: summary,
              html: [
                `<h2>${safe.track} internship application</h2>`,
                `<p><strong>Name:</strong> ${safe.name}<br />`,
                `<strong>Email:</strong> ${safe.email}<br />`,
                `<strong>Phone:</strong> ${safe.phone}<br />`,
                `<strong>College:</strong> ${safe.college}<br />`,
                `<strong>Year / programme:</strong> ${safe.studyYear}<br />`,
                `<strong>Portfolio:</strong> ${safe.portfolio}</p>`,
                `<p><strong>Note:</strong></p><p>${safe.message}</p>`,
                `<p><strong>Resume:</strong> ${safe.resume} (attached)</p>`,
              ].join(""),
              attachments: [attachment],
            }),
            transporter.sendMail({
              from: emailId,
              to: application.email,
              replyTo: recipients[0],
              subject: `We received your ${trackLabel} internship application`,
              text: [
                `Hello ${application.name},`,
                "",
                `Thank you for applying for the ${trackLabel} internship at KanProkaGno Innovation Private Limited.`,
                "Our team reviews applications as they arrive and will write back if there is a fit.",
                "",
                `Resume received: ${resumeName} (${resumeSize})`,
                "",
                "If you need to add anything, reply to this email or write to info@prokagno.co.in.",
              ].join("\n"),
              html: [
                `<h2>Application received</h2>`,
                `<p>Hello ${safe.name},</p>`,
                `<p>Thank you for applying for the <strong>${safe.track}</strong> internship at KanProkaGno Innovation Private Limited. Our team reviews applications as they arrive and will write back if there is a fit.</p>`,
                `<p><strong>Resume received:</strong> ${safe.resume}</p>`,
                `<p>If you need to add anything, reply to this email or write to <a href="mailto:info@prokagno.co.in">info@prokagno.co.in</a>.</p>`,
              ].join(""),
            }),
          ]);
        } catch (error) {
          console.error("Internship application could not be emailed", error);

          return Response.json(
            {
              success: saved,
              notificationsSent: false,
              error: saved
                ? undefined
                : "We couldn't send your application. Please email your resume to info@prokagno.co.in.",
              message: saved ? savedNote : undefined,
            },
            { status: saved ? 201 : 502 },
          );
        }

        return Response.json(
          {
            success: true,
            notificationsSent: true,
            resumeStored,
            message: "Application sent. Check your inbox for a confirmation.",
          },
          { status: 201 },
        );
      },
    },
  },
});
