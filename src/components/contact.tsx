"use client";

import { Section } from "./section";
import { profile } from "@/data/content";
import { Mail } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "");
    const from = String(form.get("email") ?? "");
    const body = String(form.get("message") ?? "");
    const mail = `mailto:${profile.email}?subject=${encodeURIComponent(
      `Portfolio contact — ${name || "new message"}`,
    )}&body=${encodeURIComponent(`${body}\n\n— ${name} <${from}>`)}`;
    window.location.href = mail;
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something."
      description="Best by email — drop me a line and I'll get back within a day."
    >
      <div className="grid gap-8 md:grid-cols-[1.1fr_1fr]">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-border bg-subtle/60 p-6"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-sm">
              <span className="mb-1 block text-xs text-muted">Name</span>
              <input
                name="name"
                required
                className="w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm outline-none transition focus:border-accent"
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block text-xs text-muted">Email</span>
              <input
                name="email"
                type="email"
                required
                className="w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm outline-none transition focus:border-accent"
              />
            </label>
          </div>
          <label className="mt-4 block text-sm">
            <span className="mb-1 block text-xs text-muted">Message</span>
            <textarea
              name="message"
              rows={5}
              required
              className="w-full resize-y rounded-lg border border-border bg-bg px-3 py-2 text-sm outline-none transition focus:border-accent"
            />
          </label>
          <button
            type="submit"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition hover:opacity-90"
          >
            Send message
          </button>
        </form>
        <div className="flex flex-col justify-between rounded-2xl border border-border bg-subtle/60 p-6">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-muted">Direct</p>
            <p className="mt-2 break-all text-lg font-medium">{profile.email}</p>
            <button
              onClick={copyEmail}
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-border bg-bg px-4 py-1.5 text-xs text-muted transition hover:text-fg"
            >
              <Mail className="h-3.5 w-3.5" />
              {copied ? "Copied!" : "Copy email"}
            </button>
          </div>
          <p className="mt-8 text-xs text-muted">
            This form opens your mail client. For a server-backed form, wire in
            Resend, Formspree, or Cloudflare Turnstile.
          </p>
        </div>
      </div>
    </Section>
  );
}
