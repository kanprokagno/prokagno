import { createFileRoute } from "@tanstack/react-router";

import { contactSchema } from "@/lib/contact-schema";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    if (character === "&") return "&amp;";
    if (character === "<") return "&lt;";
    if (character === ">") return "&gt;";
    if (character === '"') return "&quot;";
    return "&#39;";
  });
}

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "Send a valid message." }, { status: 400 });
        }

        const parsed = contactSchema.safeParse(body);
        if (!parsed.success) {
          return Response.json(
            { error: "Enter your name, a valid email address, and a message." },
            { status: 400 },
          );
        }

        const url = process.env["SUPABASE_URL"];
        const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
        if (!url || !key) {
          return Response.json({ error: "We couldn't receive your message right now." }, { status: 503 });
        }

        const { createPublicDataClient } = await import("@/lib/public-data.server");
        const client = createPublicDataClient(url, key);
        const { error: insertError } = await client.from("contact_submissions").insert({
          name: parsed.data.name,
          email: parsed.data.email,
          subject: parsed.data.subject ?? null,
          message: parsed.data.message,
        });

        if (insertError) {
          console.error("Unable to save a contact submission", insertError);
          return Response.json({ error: "We couldn't receive your message right now." }, { status: 500 });
        }

        const emailId = process.env["EMAIL_ID"];
        const emailPassword = process.env["EMAIL_PASSWORD"];
        const adminEmail = process.env["ADMIN_EMAIL"];
        if (!emailId || !emailPassword || !adminEmail) {
          return Response.json(
            { success: true, message: "Contact created successfully", notificationsSent: false },
            { status: 201 },
          );
        }

        const safeName = escapeHtml(parsed.data.name);
        const safeEmail = escapeHtml(parsed.data.email);
        const safeSubject = escapeHtml(parsed.data.subject ?? "");
        const safeMessage = escapeHtml(parsed.data.message).replace(/\r?\n/g, "<br />");
        const mailSubject = (parsed.data.subject ?? "").replace(/[\r\n]+/g, " ").trim();

        try {
          const { default: nodemailer } = await import("nodemailer");
          const transporter = nodemailer.createTransport({
            service: "Gmail",
            host: "smtp.gmail.com",
            port: 465,
            secure: true,
            auth: { user: emailId, pass: emailPassword },
          });

          await Promise.all([
            transporter.sendMail({
              from: emailId,
              to: adminEmail,
              subject: mailSubject ? `New contact inquiry: ${mailSubject}` : "New Contact Form Submission",
              text: `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\nSubject: ${parsed.data.subject ?? ""}\n\n${parsed.data.message}`,
              html: `<h2>New contact form submission</h2><p><strong>Name:</strong> ${safeName}</p><p><strong>Email:</strong> ${safeEmail}</p><p><strong>Subject:</strong> ${safeSubject || "—"}</p><p><strong>Message:</strong></p><p>${safeMessage}</p>`,
            }),
            transporter.sendMail({
              from: emailId,
              to: parsed.data.email,
              subject: "Thank you for contacting KanProkaGno Innovation Private Limited",
              text: `Hello ${parsed.data.name},\n\nWe have received your message and will get back to you as soon as possible.\n\nYour message:\n${parsed.data.message}`,
              html: `<h2>Thank you for contacting us</h2><p>Hello ${safeName},</p><p>We have received your message and will get back to you as soon as possible.</p><p><strong>Your message:</strong></p><p>${safeMessage}</p>`,
            }),
          ]);

          return Response.json(
            { success: true, message: "Contact created successfully", notificationsSent: true },
            { status: 201 },
          );
        } catch (error) {
          console.error("Contact message was saved, but Gmail notification delivery failed", error);
          return Response.json(
            { success: true, message: "Contact created successfully", notificationsSent: false },
            { status: 201 },
          );
        }
      },
    },
  },
});