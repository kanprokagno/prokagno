import { useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  CheckCircle2,
  CircuitBoard,
  Clock3,
  FileText,
  Mail,
  MapPin,
  ShieldCheck,
  Upload,
  type LucideIcon,
} from "lucide-react";

import { Reveal } from "@/components/editorial/reveal";
import { SectionHeader } from "@/components/editorial/section-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  formatFileSize,
  internshipTrackLabels,
  internshipTracks,
  resumeAccept,
  resumeMaxBytes,
  resumeProblem,
  type InternshipTrackId,
} from "@/lib/internship-schema";

const companyEmails = ["kanprokagno@gmail.com", "info@prokagno.co.in"] as const;

const trackDetails: Record<
  InternshipTrackId,
  { Icon: LucideIcon; work: string; focus: readonly string[] }
> = {
  "pcb-design": {
    Icon: CircuitBoard,
    work: "Work beside our hardware lead on real board revisions — schematic capture, component selection, layout rules, and the first power-on.",
    focus: ["Schematic capture", "Multi-layer layout", "DFM & assembly", "Bring-up"],
  },
  "iot-robotics": {
    Icon: Bot,
    work: "Assemble and debug field prototypes, from sensor buses to motor drivers, and help take a build from breadboard to enclosure.",
    focus: ["Embedded C", "Sensor fusion", "Motor control", "Telemetry"],
  },
  aiot: {
    Icon: BrainCircuit,
    work: "Train small models, deploy them to microcontrollers, and measure what they cost in memory, latency, and power.",
    focus: ["Edge inference", "TinyML", "Data pipelines", "Power budgets"],
  },
};

const processSteps = [
  {
    title: "Apply",
    detail: "Send the form with your resume, and tell us which track fits the work you want to do.",
  },
  {
    title: "Review",
    detail:
      "We read every application. Shortlisted candidates get a short call about what they have built.",
  },
  {
    title: "Bench task",
    detail:
      "A small, scoped task using the tools of the track. Real work, kept short, and reviewed with you.",
  },
  {
    title: "Decision",
    detail: "You hear back either way, with a start date and a named mentor if the answer is yes.",
  },
] as const;

const initialForm = {
  name: "",
  email: "",
  phone: "",
  college: "",
  studyYear: "",
  portfolio: "",
  message: "",
  consent: false,
  company: "",
};

interface InternshipApiResponse {
  success?: boolean;
  notificationsSent?: boolean;
  message?: string;
  error?: string;
}

function TrackSection({ onPick }: { onPick: (track: InternshipTrackId) => void }) {
  return (
    <section className="site-section internships-tracks" id="tracks">
      <div className="site-container">
        <div className="internships-tracks__head">
          <SectionHeader
            eyebrow="Three tracks"
            title={
              <>
                Pick the bench you want to <em>learn at.</em>
              </>
            }
            description="Each track runs on live work with a mentor. Choose the one that matches what you already tinker with; we will place you where you can contribute soonest."
          />
          <p className="internships-tracks__note">
            Applications are rolling. There is no deadline to wait for.
          </p>
        </div>

        <div className="internships-track-grid">
          {internshipTracks.map((track, index) => {
            const detail = trackDetails[track.id];
            const Icon = detail.Icon;

            return (
              <Reveal key={track.id} delay={index * 70}>
                <article className="internships-track">
                  <div className="internships-track__top">
                    <span className="internships-track__index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="internships-track__icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                  </div>
                  <h3>{track.label}</h3>
                  <p className="internships-track__summary">{track.summary}</p>
                  <p className="internships-track__work">{detail.work}</p>
                  <ul
                    className="internships-track__focus"
                    aria-label={`${track.label} focus areas`}
                  >
                    {detail.focus.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <a
                    className="internships-track__link"
                    href="#apply"
                    onClick={() => onPick(track.id)}
                  >
                    Apply for {internshipTrackLabels[track.id]}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section
      className="site-section internships-process"
      aria-label="Internship application process"
    >
      <div className="site-container">
        <SectionHeader
          eyebrow="How it works"
          title={
            <>
              Four steps, no <em>mystery.</em>
            </>
          }
          description="The same process for every track, and an answer either way. Expect to hear from us within two weeks of applying."
        />

        <ol className="internships-process__grid">
          {processSteps.map((step, index) => (
            <li className="internships-step" key={step.title}>
              <span className="internships-step__index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

interface ApplicationFormProps {
  track: InternshipTrackId | "";
  onTrackChange: (track: InternshipTrackId | "") => void;
}

function ApplicationForm({ track, onTrackChange }: ApplicationFormProps) {
  const [form, setForm] = useState(initialForm);
  const [resume, setResume] = useState<File | null>(null);
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{
    kind: "success" | "error";
    message: string;
  } | null>(null);
  const resumeInput = useRef<HTMLInputElement>(null);

  function update(key: keyof typeof initialForm, value: string | boolean) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!resume) {
      setFeedback({
        kind: "error",
        message: "Attach your resume as a PDF, DOC, or DOCX file before sending.",
      });
      resumeInput.current?.focus();
      return;
    }

    const fileIssue = resumeProblem(resume);
    if (fileIssue) {
      setFeedback({ kind: "error", message: fileIssue });
      resumeInput.current?.focus();
      return;
    }

    setSending(true);
    setFeedback(null);

    const payload = new FormData();
    payload.set("name", form.name);
    payload.set("email", form.email);
    payload.set("phone", form.phone);
    payload.set("college", form.college);
    payload.set("studyYear", form.studyYear);
    payload.set("track", track);
    payload.set("portfolio", form.portfolio);
    payload.set("message", form.message);
    payload.set("consent", String(form.consent));
    payload.set("company", form.company);
    payload.set("resume", resume);

    try {
      const response = await fetch("/api/internships", { method: "POST", body: payload });
      const result = (await response.json().catch(() => null)) as InternshipApiResponse | null;

      if (!response.ok || !result?.success) {
        setFeedback({
          kind: "error",
          message:
            result?.error ??
            "Something went wrong while sending your application. Please try again, or email your resume to info@prokagno.co.in.",
        });
        return;
      }

      setForm(initialForm);
      setResume(null);
      onTrackChange("");
      if (resumeInput.current) resumeInput.current.value = "";
      setFeedback({
        kind: "success",
        message:
          result.message ?? "Application sent. Check your inbox for a confirmation from our team.",
      });
    } catch {
      setFeedback({
        kind: "error",
        message:
          "We could not reach the server. Check your connection and try again, or email your resume to info@prokagno.co.in.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="site-section internships-apply" id="apply">
      <div className="site-container internships-apply__inner">
        <div className="internships-apply__form-col">
          <SectionHeader
            eyebrow="Application"
            title={
              <>
                Tell us what you have <em>built.</em>
              </>
            }
            description="One form for all three tracks. Fields marked * are required, and your resume is sent straight to the team."
          />

          <form className="internships-form" onSubmit={handleSubmit}>
            <div className="internships-form__grid">
              <label className="internships-field" htmlFor="internship-name">
                <span>
                  Full name <span className="internships-field__required">*</span>
                </span>
                <Input
                  id="internship-name"
                  name="name"
                  autoComplete="name"
                  maxLength={120}
                  required
                  value={form.name}
                  className="site-form-field"
                  placeholder="Your name"
                  onChange={(event) => update("name", event.target.value)}
                />
              </label>

              <label className="internships-field" htmlFor="internship-email">
                <span>
                  Email <span className="internships-field__required">*</span>
                </span>
                <Input
                  id="internship-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  value={form.email}
                  className="site-form-field"
                  placeholder="you@example.com"
                  onChange={(event) => update("email", event.target.value)}
                />
              </label>

              <label className="internships-field" htmlFor="internship-phone">
                <span>
                  Phone <span className="internships-field__required">*</span>
                </span>
                <Input
                  id="internship-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={20}
                  required
                  value={form.phone}
                  className="site-form-field"
                  placeholder="+91 98765 43210"
                  onChange={(event) => update("phone", event.target.value)}
                />
              </label>

              <label className="internships-field" htmlFor="internship-college">
                College or university
                <Input
                  id="internship-college"
                  name="college"
                  autoComplete="organization"
                  maxLength={160}
                  value={form.college}
                  className="site-form-field"
                  placeholder="Where you study"
                  onChange={(event) => update("college", event.target.value)}
                />
              </label>

              <label className="internships-field" htmlFor="internship-study-year">
                Year / programme
                <Input
                  id="internship-study-year"
                  name="studyYear"
                  maxLength={60}
                  value={form.studyYear}
                  className="site-form-field"
                  placeholder="e.g. 3rd year, B.Tech ECE"
                  onChange={(event) => update("studyYear", event.target.value)}
                />
              </label>

              <label className="internships-field" htmlFor="internship-track">
                <span>
                  Track <span className="internships-field__required">*</span>
                </span>
                <select
                  id="internship-track"
                  name="track"
                  required
                  className="internships-select site-form-field"
                  value={track}
                  onChange={(event) => onTrackChange(event.target.value as InternshipTrackId)}
                >
                  <option value="" disabled>
                    Choose a track
                  </option>
                  {internshipTracks.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="internships-field" htmlFor="internship-portfolio">
              Portfolio, GitHub, or drive link
              <Input
                id="internship-portfolio"
                name="portfolio"
                type="url"
                maxLength={300}
                value={form.portfolio}
                className="site-form-field"
                placeholder="https://"
                onChange={(event) => update("portfolio", event.target.value)}
              />
            </label>

            <label className="internships-field" htmlFor="internship-message">
              <span>
                What have you built? <span className="internships-field__required">*</span>
              </span>
              <Textarea
                id="internship-message"
                name="message"
                rows={5}
                minLength={20}
                maxLength={2000}
                required
                value={form.message}
                className="site-form-field resize-y"
                placeholder="A project, a repair, a board that did not work the first time — tell us what you did and what you learned."
                onChange={(event) => update("message", event.target.value)}
              />
            </label>

            <div className="internships-field">
              <span id="internship-resume-label">
                Resume <span className="internships-field__required">*</span>
              </span>
              <label className="internships-file" htmlFor="internship-resume">
                <input
                  ref={resumeInput}
                  id="internship-resume"
                  name="resume"
                  type="file"
                  accept={resumeAccept}
                  required
                  className="internships-file__input"
                  aria-describedby="internship-resume-hint"
                  onChange={(event) => {
                    const file = event.target.files?.[0] ?? null;
                    setResume(file);
                    if (file) {
                      const issue = resumeProblem(file);
                      setFeedback(issue ? { kind: "error", message: issue } : null);
                    }
                  }}
                />
                <span className="internships-file__face" aria-hidden="true">
                  <span className="internships-file__icon">
                    <Upload size={18} />
                  </span>
                  <span className="internships-file__body">
                    <span className="internships-file__title">
                      {resume ? resume.name : "Attach your resume"}
                    </span>
                    <span className="internships-file__hint" id="internship-resume-hint">
                      {resume
                        ? formatFileSize(resume.size)
                        : `PDF, DOC, or DOCX · up to ${formatFileSize(resumeMaxBytes)}`}
                    </span>
                  </span>
                  <span className="internships-file__action">{resume ? "Change" : "Browse"}</span>
                </span>
              </label>
            </div>

            <label className="internships-consent" htmlFor="internship-consent">
              <input
                id="internship-consent"
                name="consent"
                type="checkbox"
                checked={form.consent}
                required
                onChange={(event) => update("consent", event.target.checked)}
              />
              <span>
                I agree that KanProkaGno Innovation Private Limited may use these details to review
                my application.
              </span>
            </label>

            <div className="internships-honeypot" aria-hidden="true">
              <label htmlFor="internship-company">Company</label>
              <input
                id="internship-company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.company}
                onChange={(event) => update("company", event.target.value)}
              />
            </div>

            {feedback ? (
              <p
                className={`internships-feedback internships-feedback--${feedback.kind}`}
                role="status"
                aria-live="polite"
              >
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>{feedback.message}</span>
              </p>
            ) : null}

            <div className="internships-form__submit">
              <Button type="submit" size="lg" disabled={sending}>
                {sending ? "Sending…" : "Send application"}
                <ArrowRight aria-hidden="true" />
              </Button>
              <p>
                <FileText size={14} aria-hidden="true" />
                Your resume travels with the application. No account needed.
              </p>
            </div>
          </form>
        </div>

        <aside className="internships-apply__aside" aria-label="Application notes and contacts">
          <div className="site-board internships-apply__board">
            <p className="site-eyebrow">Before you send</p>
            <ul className="internships-checklist">
              <li>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>Resume as PDF, DOC, or DOCX, up to {formatFileSize(resumeMaxBytes)}.</span>
              </li>
              <li>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>A note of a few sentences about something you built or fixed.</span>
              </li>
              <li>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>Links to a portfolio, GitHub, or drive folder are welcome.</span>
              </li>
              <li>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>One application is enough — there is no need to apply twice.</span>
              </li>
            </ul>
          </div>

          <div className="site-board internships-apply__contact">
            <p className="site-eyebrow">Questions first?</p>
            <p>
              Write to either company address and mention the track in the subject line. If the form
              is ever unavailable, email your resume directly.
            </p>
            <ul>
              {companyEmails.map((email) => (
                <li key={email}>
                  <Mail size={16} aria-hidden="true" />
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              ))}
            </ul>
            <div className="internships-apply__meta">
              <span>
                <MapPin size={14} aria-hidden="true" />
                Mangalagiri, Andhra Pradesh
              </span>
              <span>
                <Clock3 size={14} aria-hidden="true" />
                Reviewed on a rolling basis
              </span>
              <span>
                <ShieldCheck size={14} aria-hidden="true" />
                Details used for hiring only
              </span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function InternshipsHero() {
  return (
    <section
      className="internships-hero"
      aria-label="Internships at KanProkaGno Innovation Private Limited"
    >
      <div className="site-container internships-hero__inner">
        <div className="internships-hero__copy">
          <p className="site-eyebrow">Internships · Applications open</p>
          <h1 className="internships-hero__title">
            Start where the hardware <em>actually is.</em>
          </h1>
          <p className="internships-hero__lead">
            Three tracks across the bench: PCB Design, IoT &amp; Robotics, and AIoT. You will work
            on live boards and connected devices with a named mentor, not on a slide deck.
          </p>

          <div className="internships-hero__actions">
            <Button asChild size="lg">
              <a href="#apply">
                Apply now
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#tracks">
                See the three tracks
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>

        <div className="internships-hero__board site-board">
          <p className="site-eyebrow">At a glance</p>
          <dl>
            <div>
              <dt>Tracks</dt>
              <dd>PCB · IoT &amp; Robotics · AIoT</dd>
            </div>
            <div>
              <dt>Format</dt>
              <dd>Studio bench + lab</dd>
            </div>
            <div>
              <dt>Mentoring</dt>
              <dd>One named mentor</dd>
            </div>
            <div>
              <dt>Applications</dt>
              <dd>Rolling, year-round</dd>
            </div>
            <div>
              <dt>Resume</dt>
              <dd>PDF, DOC, or DOCX</dd>
            </div>
          </dl>
          <p className="site-board__note">
            One form, one resume. Tell us which bench you want and what you have already built.
          </p>
        </div>
      </div>
    </section>
  );
}

export function InternshipsPage() {
  const [track, setTrack] = useState<InternshipTrackId | "">("");

  return (
    <>
      <InternshipsHero />
      <TrackSection onPick={setTrack} />
      <ProcessSection />
      <ApplicationForm track={track} onTrackChange={setTrack} />
    </>
  );
}
