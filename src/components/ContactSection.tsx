import React, { useState, useRef, useEffect } from "react";
import { AlertCircle, Check, CheckCircle2, Copy, Github, Linkedin, Mail, RefreshCw, Send } from "lucide-react";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "../constants";

interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

const INITIAL_FORM: ContactFormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export default function ContactSection() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    kind: "success" | "error" | "fallback";
    text: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject.trim() || "Portfolio Inquiry");
    const body = encodeURIComponent(
      `${form.message.trim()}\n\n—\n${form.name.trim()} (${form.email.trim()})`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (name.length < 2) {
      setStatusMessage({ kind: "error", text: "Please enter your name (at least 2 characters)." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setStatusMessage({ kind: "error", text: "Please enter a valid email address." });
      return;
    }
    if (subject.length < 3) {
      setStatusMessage({ kind: "error", text: "Please include a brief subject (at least 3 characters)." });
      return;
    }
    if (message.length < 10) {
      setStatusMessage({ kind: "error", text: "Please write a message of at least 10 characters." });
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, website: form.website }),
        signal: controller.signal,
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        delivered?: boolean;
        fallback?: string;
        error?: string;
        message?: string;
      };

      if (response.ok && payload.delivered) {
        setStatusMessage({
          kind: "success",
          text: payload.message || "Message sent. Ravi will reply soon.",
        });
        setForm(INITIAL_FORM);
        return;
      }

      // Preserve user's draft in all failure or unconfigured states
      if (payload.fallback === "mailto" || response.status === 503) {
        setStatusMessage({
          kind: "fallback",
          text:
            payload.error ||
            "Direct form relay is not configured on this deployment. Your draft is saved below—click 'Send via Email App' to send it directly.",
        });
        return;
      }

      setStatusMessage({
        kind: "error",
        text: payload.error || "Unable to submit message right now. Your draft is preserved.",
      });
    } catch (err) {
      const timedOut = err instanceof DOMException && err.name === "AbortError";
      setStatusMessage({
        kind: "fallback",
        text: timedOut
          ? "Request timed out. Your draft is preserved—retry or send directly via your email app."
          : "Network unreachable. Your draft is preserved—retry or send directly via your email app.",
      });
    } finally {
      clearTimeout(timeoutId);
      if (abortRef.current === controller) {
        setIsSubmitting(false);
      }
    }
  };

  const handleCopyEmail = async () => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div id="contact-panel" className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="space-y-5 lg:col-span-5">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-200">
          Get in Touch
        </span>
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Let’s Build Something Reliable
        </h2>
        <p className="text-sm leading-relaxed text-slate-400">
          Open to software engineering internships, applied AI collaborations, cloud/networking
          discussions, and full-time roles starting 2027.
        </p>

        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#070d19]/80 p-4">
            <div className="min-w-0">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">Direct Email</span>
              <a href={SOCIAL_LINKS.email} className="break-all font-mono text-xs text-white hover:text-sky-200">
                {CONTACT_EMAIL}
              </a>
            </div>
            <button
              type="button"
              onClick={() => void handleCopyEmail()}
              aria-label="Copy email"
              className="shrink-0 cursor-pointer rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 font-mono text-[10px] text-white hover:bg-white/10"
            >
              {copiedEmail ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#070d19]/80 p-4 font-mono text-xs text-white transition hover:border-sky-200/40"
            >
              <Github className="h-4 w-4 text-sky-200" /> GitHub
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#070d19]/80 p-4 font-mono text-xs text-white transition hover:border-sky-200/40"
            >
              <Linkedin className="h-4 w-4 text-sky-200" /> LinkedIn
            </a>
          </div>
        </div>
      </div>

      <form
        onSubmit={(e) => void handleSubmit(e)}
        noValidate
        className="space-y-4 rounded-3xl border border-white/10 bg-[#070d19]/85 p-6 sm:p-8 lg:col-span-7"
      >
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Leave blank</label>
          <input
            id="contact-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="contact-name" className="font-mono text-[11px] uppercase tracking-wider text-slate-300">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              maxLength={80}
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Your name"
              className="w-full rounded-xl border border-white/15 bg-[#04070d] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-200 focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="contact-email" className="font-mono text-[11px] uppercase tracking-wider text-slate-300">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              maxLength={160}
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-white/15 bg-[#04070d] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-200 focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-subject" className="font-mono text-[11px] uppercase tracking-wider text-slate-300">
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            maxLength={120}
            value={form.subject}
            onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
            placeholder="Internship opportunity / project inquiry"
            className="w-full rounded-xl border border-white/15 bg-[#04070d] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-200 focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-message" className="font-mono text-[11px] uppercase tracking-wider text-slate-300">
            Message
          </label>
          <textarea
            id="contact-message"
            required
            rows={4}
            maxLength={2500}
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            placeholder="Share a quick note about the role, project, or question..."
            className="w-full resize-y rounded-xl border border-white/15 bg-[#04070d] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-200 focus:outline-none"
          />
        </div>

        {statusMessage && (
          <div
            role="status"
            aria-live="polite"
            className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
              statusMessage.kind === "success"
                ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-200"
                : statusMessage.kind === "fallback"
                ? "border-sky-300/30 bg-sky-300/10 text-sky-100"
                : "border-rose-400/30 bg-rose-500/10 text-rose-200"
            }`}
          >
            {statusMessage.kind === "success" ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            )}
            <div className="space-y-2">
              <p>{statusMessage.text}</p>
              {statusMessage.kind === "fallback" && (
                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#04070d] hover:bg-slate-200"
                >
                  <Mail className="h-3.5 w-3.5" /> Send via Email App
                </a>
              )}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <a
            href={buildMailtoHref()}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 underline decoration-white/20 underline-offset-2 hover:text-white"
          >
            <Mail className="h-3.5 w-3.5" /> Prefer mailto?
          </a>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-[#04070d] transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </div>
      </form>
    </div>
  );
}
