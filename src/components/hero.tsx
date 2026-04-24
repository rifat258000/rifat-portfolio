"use client";

import { motion } from "framer-motion";
import { profile, socials } from "@/data/content";
import { ArrowRight } from "lucide-react";
import { GithubIcon, LinkedinIcon, MailIcon, XIcon } from "./icons";

const iconFor = (name: string) => {
  switch (name) {
    case "github":
      return GithubIcon;
    case "twitter":
      return XIcon;
    case "linkedin":
      return LinkedinIcon;
    default:
      return MailIcon;
  }
};

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-6 pt-36 pb-24 md:pt-44 md:pb-32">
      <div
        className="pointer-events-none absolute inset-0 -z-10 mask-fade-b opacity-60"
        aria-hidden
      >
        <div className="absolute left-1/2 top-24 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-br from-accent/20 via-accent/0 to-fuchsia-400/20 blur-3xl" />
      </div>
      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-full border border-border bg-subtle text-xl font-semibold tracking-tight"
        >
          {profile.avatarInitials}
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="text-balance text-5xl font-semibold tracking-tight md:text-7xl"
        >
          {profile.name}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-5 text-balance text-lg text-muted md:text-xl"
        >
          {profile.tagline} — based in {profile.location}.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg shadow-card transition hover:shadow-cardHover"
          >
            View projects
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-subtle px-5 py-2.5 text-sm font-medium text-fg transition hover:bg-fg/5"
          >
            Get in touch
          </a>
        </motion.div>
        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-8 flex items-center justify-center gap-4 text-muted"
        >
          {socials.map((s) => {
            const Icon = iconFor(s.icon);
            return (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-9 w-9 place-items-center rounded-full border border-border bg-subtle transition hover:bg-fg/5 hover:text-fg"
                  aria-label={s.label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              </li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
