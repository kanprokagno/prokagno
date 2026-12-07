import { useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { leafBoard } from "@/lib/leaf-board";

interface PreorderFormProps {
  selectedVariant: string;
  onVariantChange: (variant: string) => void;
}

interface ContactApiResponse {
  success?: boolean;
  notificationsSent?: boolean;
  error?: string;
}

const initialForm = {
  name: "",
  email: "",
  phone: "",
  organisation: "",
  quantity: "1",
  useCase: "",
};

function formatPrice(variant: (typeof leafBoard.variants)[number]) {
  return variant.price !== null ? `₹${variant.price.toLocaleString("en-IN")}` : variant.priceNote;
}

export function PreorderForm({ selectedVariant, onVariantChange }: PreorderFormProps) {
  const [form, setForm] = useState(initialForm);
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: "success" | "error"; message: string } | null>(
    null,
  );

  const variant = leafBoard.variants.find((item) => item.name === selectedVariant);
  const feedbackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (feedback) feedbackRef.current?.focus();
  }, [feedback]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setFeedback(null);

    const quantity = Math.max(1, Number(form.quantity) || 1);
    const subject = `Pre-order · ${selectedVariant} · Qty ${quantity}`;
    const message = [
      "Leaf Board 2.0 pre-order request",
      "",
      `Board: ${selectedVariant}`,
      `Quantity: ${quantity}`,
      `Phone: ${form.phone || "Not provided"}`,
      `Organisation: ${form.organisation || "Not provided"}`,
      "",
      "Planned use:",
      form.useCase,
    ].join("\n");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject,
          message,
        }),
      });
      const result = (await response.json()) as ContactApiResponse;

      if (!response.ok || !result.success) {
        throw new Error(result.error ?? "We couldn't send your request. Please try again.");
      }

      setForm(initialForm);
      setFeedback({
        kind: "success",
        message: result.notificationsSent
          ? "Your pre-order request is in. We'll confirm availability, pricing, and delivery by email within 1–2 business days."
          : "Your request was received. For the quickest confirmation, email info@prokagno.co.in.",
      });
    } catch (error) {
      setFeedback({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "We couldn't send your request. Please try again.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="site-section preorder" id="preorder" aria-label="Pre-order the Leaf Board">
      <div className="site-container">
        <div className="shop-section-head">
          <div>
            <p className="site-eyebrow">Pre-order</p>
            <h2 className="preorder__title">
              Reserve your <em>Leaf Board.</em>
            </h2>
            <div className="site-rule" />
            <p className="preorder__lead">
              Tell us which board you need and how you plan to use it. We will confirm
              configuration, quantity, and delivery before anything is committed.
            </p>
          </div>
          <p className="shop-section-note">No payment now · Human confirmation</p>
        </div>

        <div className="preorder__inner">
          <form className="preorder__form" onSubmit={handleSubmit}>
            <div className="preorder__form-head">
              <h3>Pre-order request</h3>
              <p>Fields marked with * are required.</p>
            </div>

            <div className="preorder__board-row">
              <label className="preorder__field" htmlFor="preorder-variant">
                <span>
                  Board{" "}
                  <span className="preorder__required" aria-hidden="true">
                    *
                  </span>
                </span>
                <select
                  id="preorder-variant"
                  name="variant"
                  className="site-form-field site-select"
                  value={selectedVariant}
                  required
                  onChange={(event) => onVariantChange(event.target.value)}
                >
                  {leafBoard.variants.map((item) => (
                    <option key={item.name} value={item.name}>
                      {item.shortName ?? item.name} - {formatPrice(item)}
                    </option>
                  ))}
                </select>
              </label>

              <label className="preorder__field" htmlFor="preorder-quantity">
                Quantity
                <Input
                  id="preorder-quantity"
                  name="quantity"
                  type="number"
                  min={1}
                  max={999}
                  required
                  value={form.quantity}
                  className="site-form-field"
                  onChange={(event) =>
                    setForm((current) => ({ ...current, quantity: event.target.value }))
                  }
                />
              </label>
            </div>

            <div className="preorder__form-grid">
              <label className="preorder__field" htmlFor="preorder-name">
                <span>
                  Name{" "}
                  <span className="preorder__required" aria-hidden="true">
                    *
                  </span>
                </span>
                <Input
                  id="preorder-name"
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

              <label className="preorder__field" htmlFor="preorder-email">
                <span>
                  Email{" "}
                  <span className="preorder__required" aria-hidden="true">
                    *
                  </span>
                </span>
                <Input
                  id="preorder-email"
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

              <label className="preorder__field" htmlFor="preorder-phone">
                Phone
                <Input
                  id="preorder-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={30}
                  value={form.phone}
                  className="site-form-field"
                  placeholder="+91"
                  onChange={(event) =>
                    setForm((current) => ({ ...current, phone: event.target.value }))
                  }
                />
              </label>

              <label className="preorder__field" htmlFor="preorder-organisation">
                School / organisation
                <Input
                  id="preorder-organisation"
                  name="organisation"
                  autoComplete="organization"
                  maxLength={160}
                  value={form.organisation}
                  className="site-form-field"
                  placeholder="Optional"
                  onChange={(event) =>
                    setForm((current) => ({ ...current, organisation: event.target.value }))
                  }
                />
              </label>
            </div>

            <label className="preorder__field" htmlFor="preorder-use-case">
              <span>
                Planned use{" "}
                <span className="preorder__required" aria-hidden="true">
                  *
                </span>
              </span>
              <Textarea
                id="preorder-use-case"
                name="useCase"
                rows={4}
                maxLength={2000}
                required
                value={form.useCase}
                className="site-form-field resize-y"
                placeholder="A classroom rollout, a robotics build, a sensor network…"
                onChange={(event) =>
                  setForm((current) => ({ ...current, useCase: event.target.value }))
                }
              />
            </label>

            <p className="preorder__privacy">
              No payment is taken now. We use these details only to confirm your pre-order and
              arrange delivery. Need a quote first? Email{" "}
              <a href="mailto:info@prokagno.co.in">info@prokagno.co.in</a>.
            </p>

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
                    {feedback.kind === "success" ? "Request received" : "Could not send"}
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
                        Send another request
                      </Button>
                    </div>
                  ) : null}
                </div>
              </div>
            ) : null}

            <div className="preorder__actions">
              <Button type="submit" size="lg" className="site-cta" disabled={sending}>
                {sending ? "Sending…" : "Send pre-order request"}
                <ArrowRight aria-hidden="true" />
              </Button>
              <span className="preorder__response">Typical response: 1–2 business days</span>
            </div>
          </form>

          <aside className="preorder__aside">
            <div className="site-board">
              <p className="site-eyebrow">What happens next</p>
              <ol className="preorder__steps">
                <li>
                  <span aria-hidden="true">01</span>
                  <div>
                    <strong>Send your request</strong>
                    <p>Choose a board, quantity, and describe the project it is for.</p>
                  </div>
                </li>
                <li>
                  <span aria-hidden="true">02</span>
                  <div>
                    <strong>We confirm the details</strong>
                    <p>
                      Availability, configuration, pricing, and delivery timelines — in writing.
                    </p>
                  </div>
                </li>
                <li>
                  <span aria-hidden="true">03</span>
                  <div>
                    <strong>Build with support</strong>
                    <p>Your board ships with documentation and a direct line back to the team.</p>
                  </div>
                </li>
              </ol>

              {variant ? (
                <div className="preorder__summary">
                  <span>Selected</span>
                  <strong>{variant.name}</strong>
                  <p>{formatPrice(variant)}</p>
                </div>
              ) : null}

              <p className="preorder__meta">
                Questions? <a href="tel:+918985930500">+91 89859 30500</a>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
