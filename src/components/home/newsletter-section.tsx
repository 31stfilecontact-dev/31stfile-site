"use client";

import * as React from "react";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type SubmitStatus =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

export function NewsletterSection() {
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<SubmitStatus>({ kind: "idle" });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setStatus({
        kind: "error",
        message: "Please enter your email address.",
      });
      return;
    }

    if (!EMAIL_RE.test(trimmed)) {
      setStatus({
        kind: "error",
        message: "Please enter a valid email address (for example, name@company.com).",
      });
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_NEWSLETTER_URL?.trim();
    if (!endpoint) {
      setStatus({
        kind: "error",
        message:
          "Newsletter subscription endpoint is not configured yet (NEXT_PUBLIC_NEWSLETTER_URL).",
      });
      return;
    }

    setStatus({ kind: "submitting" });

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain",
        },
        body: JSON.stringify({
          email: trimmed,
          source: "31stfile.com",
        }),
      });

      const rawText = await response.text();
      let payload: Record<string, unknown> | null = null;
      try {
        payload = rawText ? (JSON.parse(rawText) as Record<string, unknown>) : null;
      } catch {
        payload = null;
      }

      if (!response.ok) {
        const msg =
          (payload && typeof payload.message === "string" && payload.message) ||
          (payload && typeof payload.error === "string" && payload.error) ||
          `Subscription failed (${response.status}). Please try again.`;
        setStatus({ kind: "error", message: msg });
        return;
      }

      if (!payload) {
        setStatus({
          kind: "error",
          message: "Unexpected response from the newsletter service. Please try again.",
        });
        return;
      }

      if (payload.ok === false || payload.status === "error" || typeof payload.error === "string") {
        const msg =
          (typeof payload.message === "string" && payload.message) ||
          (typeof payload.error === "string" && payload.error) ||
          "Could not complete subscription. Please try again.";
        setStatus({ kind: "error", message: msg });
        return;
      }

      const successMsg =
        (typeof payload.message === "string" && payload.message) ||
        "You are subscribed to The weekly compliance note.";
      setEmail("");
      setStatus({ kind: "success", message: successMsg });
    } catch {
      setStatus({
        kind: "error",
        message: "Network error while subscribing. Please check your connection and try again.",
      });
    }
  };

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-heading"
      className="w-full bg-[#EAF2FC] px-6 py-20 text-[#0B1F44] md:px-12 md:py-24"
    >
      <div className="mx-auto w-full max-w-6xl rounded-3xl bg-[#0B1F44] px-6 py-12 text-white sm:px-10 md:px-14 md:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8CC4FF]">
              04 / Newsletter
            </p>
            <h2
              id="newsletter-heading"
              className="mt-2 font-display text-3xl uppercase leading-[0.96] tracking-tight sm:text-5xl"
            >
              The weekly compliance note
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
              A concise weekly briefing on Indian direct tax deadlines, CBDT/MCA notifications, and financial reporting updates.
            </p>
          </div>

          <div className="lg:col-span-6">
            <form onSubmit={handleSubmit} noValidate className="space-y-3">
              <div className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status.kind !== "idle") setStatus({ kind: "idle" });
                  }}
                  aria-invalid={status.kind === "error"}
                  aria-describedby="newsletter-status"
                  disabled={status.kind === "submitting"}
                  className="h-12 w-full shrink-0 rounded-full border border-[#8CC4FF]/35 bg-white px-5 text-sm font-medium text-[#0B1F44] placeholder:text-[#0B1F44]/50 focus-visible:outline-2 focus-visible:outline-[#8CC4FF] focus-visible:outline-offset-2 disabled:opacity-60 sm:flex-1"
                />
                <button
                  type="submit"
                  disabled={status.kind === "submitting"}
                  className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#8CC4FF] px-7 text-xs font-bold uppercase tracking-[0.08em] text-[#0B1F44] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status.kind === "submitting" ? "Subscribing..." : "Subscribe"}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <div
                id="newsletter-status"
                aria-live="polite"
                className="min-h-[24px] text-sm"
              >
                {status.kind === "success" && (
                  <p className="flex items-center gap-2 font-medium text-[#8CC4FF]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{status.message}</span>
                  </p>
                )}
                {status.kind === "error" && (
                  <p className="flex items-center gap-2 font-medium text-[#EAF2FC]">
                    <AlertCircle className="h-4 w-4 shrink-0 text-[#8CC4FF]" aria-hidden="true" />
                    <span>{status.message}</span>
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
