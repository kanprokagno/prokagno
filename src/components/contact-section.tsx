import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface ContactApiResponse {
  success?: boolean;
  notificationsSent?: boolean;
  error?: string;
}

const initialForm = { name: "", email: "", subject: "", message: "" };

export function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: "success" | "error"; message: string } | null>(
    null,
  );
  const feedbackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (feedback) feedbackRef.current?.focus();
  }, [feedback]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = (await response.json()) as ContactApiResponse;

      if (!response.ok || !result.success) {
        throw new Error(result.error ?? "We couldn't send your message. Please try again.");
      }

      setForm(initialForm);
      setFeedback({
        kind: "success",
        message: result.notificationsSent
          ? "Thank you — your message has been sent. We’ll be in touch soon."
          : "Your message was received. For the quickest response, email info@prokagno.co.in.",
      });
    } catch (error) {
      setFeedback({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "We couldn't send your message. Please try again.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="site-section contact-section" id="contact">
      <div className="site-container">
        <div className="contact-split">
          <div className="contact-split__aside">
            <p className="site-eyebrow">Let’s work together</p>
            <h2 className="contact-split__title">
              Get in <em>touch.</em>
            </h2>
            <p className="contact-split__lead">
              Have questions or want to collaborate? Send our team a message and we’ll respond as
              soon as possible.
            </p>

            <ul className="contact-split__details">
              <li>
                <MapPin size={17} aria-hidden="true" />
                <div>
                  <span>Visit</span>
                  <p>17-2-40, Chinakakani, Mangalagiri, Guntur, Andhra Pradesh 522503</p>
                </div>
              </li>
              <li>
                <Mail size={17} aria-hidden="true" />
                <div>
                  <span>Email</span>
                  <p>
                    <a href="mailto:info@prokagno.co.in">info@prokagno.co.in</a>
                    <br />
                    <a href="mailto:kanprokagno@gmail.com">kanprokagno@gmail.com</a>
                  </p>
                </div>
              </li>
              <li>
                <Phone size={17} aria-hidden="true" />
                <div>
                  <span>Call</span>
                  <p>
                    <a href="tel:+918985930500">+91 89859 30500</a>
                  </p>
                </div>
              </li>
            </ul>

            <div className="contact-split__map">
              <iframe
                className="site-map-frame"
                title="Map to KanProkaGno Innovation Private Limited in Mangalagiri"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=17-2-40%2C%20Chinakakani%2C%20Mangalagiri%2C%20Guntur%2C%20Andhra%20Pradesh%20522503&output=embed"
              />
            </div>
          </div>

          <form className="contact-split__form" onSubmit={handleSubmit}>
            <div className="contact-split__form-head">
              <h3>Send a message</h3>
              <p>Fields marked with * are required.</p>
            </div>

            <div className="contact-split__form-grid">
              <label className="grid gap-2 text-sm font-medium" htmlFor="contact-name">
                <span>
                  Name{" "}
                  <span className="text-clay-deep" aria-hidden="true">
                    *
                  </span>
                </span>
                <Input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  maxLength={120}
                  required
                  value={form.name}
                  className="site-form-field"
                  placeholder="Your name"
                  onChange={(event) =>
                    setForm((current) => ({ ...current, name: event.target.value }))
                  }
                />
              </label>
              <label className="grid gap-2 text-sm font-medium" htmlFor="contact-email">
                <span>
                  Email{" "}
                  <span className="text-clay-deep" aria-hidden="true">
                    *
                  </span>
                </span>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  value={form.email}
                  className="site-form-field"
                  placeholder="you@example.com"
                  onChange={(event) =>
                    setForm((current) => ({ ...current, email: event.target.value }))
                  }
                />
              </label>
            </div>

            <label className="grid gap-2 text-sm font-medium" htmlFor="contact-subject">
              Subject
              <Input
                id="contact-subject"
                name="subject"
                maxLength={160}
                value={form.subject}
                className="site-form-field"
                placeholder="How can we help?"
                onChange={(event) =>
                  setForm((current) => ({ ...current, subject: event.target.value }))
                }
              />
            </label>

            <label className="grid gap-2 text-sm font-medium" htmlFor="contact-message">
              <span>
                Message{" "}
                <span className="text-clay-deep" aria-hidden="true">
                  *
                </span>
              </span>
              <Textarea
                id="contact-message"
                name="message"
                rows={5}
                maxLength={5000}
                required
                value={form.message}
                className="site-form-field resize-y"
                placeholder="Tell us a little about what you need."
                onChange={(event) =>
                  setForm((current) => ({ ...current, message: event.target.value }))
                }
              />
            </label>

            {feedback ? (
              <div
                className={`form-status form-status--${feedback.kind}`}
                role="status"
                aria-live="polite"
                ref={feedbackRef}
                tabIndex={-1}
              >
                {feedback.kind === "success" ? (
                  <CheckCircle2 size={18} aria-hidden="true" />
                ) : (
                  <AlertCircle size={18} aria-hidden="true" />
                )}
                <div>
                  <strong>
                    {feedback.kind === "success" ? "Message received" : "Could not send"}
                  </strong>
                  <p>{feedback.message}</p>
                  {feedback.kind === "success" ? (
                    <div className="form-status__actions">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setFeedback(null)}
                      >
                        <RotateCcw size={14} aria-hidden="true" />
                        Send another message
                      </Button>
                    </div>
                  ) : null}
                </div>
              </div>
            ) : null}

            <p className="contact-split__privacy">
              We use your details only to reply to this enquiry. For the quickest response, email{" "}
              <a href="mailto:info@prokagno.co.in">info@prokagno.co.in</a>.
            </p>

            <Button
              className="w-full self-start site-cta sm:w-auto"
              type="submit"
              size="lg"
              disabled={sending}
            >
              {sending ? "Sending…" : "Send message"}
              <ArrowRight aria-hidden="true" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
