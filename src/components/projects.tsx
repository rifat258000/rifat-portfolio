"use client";

import { Section } from "./section";
import { projects } from "@/data/content";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./icons";
import { motion } from "framer-motion";

const glows = [
  "rgb(var(--c-blue) / 0.18)",
  "rgb(var(--c-violet) / 0.18)",
  "rgb(var(--c-pink) / 0.18)",
  "rgb(var(--c-amber) / 0.18)",
  "rgb(var(--c-teal) / 0.18)",
  "rgb(var(--c-green) / 0.18)",
];

const tagColor = (tag: string) => {
  let h = 0;
  for (let i = 0; i < tag.length; i++) h = (h + tag.charCodeAt(i)) % 6;
  return [
    "rgb(var(--c-blue))",
    "rgb(var(--c-violet))",
    "rgb(var(--c-pink))",
    "rgb(var(--c-amber))",
    "rgb(var(--c-teal))",
    "rgb(var(--c-green))",
  ][h];
};

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Things I've built."
      description="Selected work. Full list and source on GitHub."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p, idx) => (
          <motion.article
            key={p.name}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-subtle/60 p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-cardHover"
          >
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: glows[idx % glows.length] }}
              aria-hidden
            />
            <div className="relative">
              <h3 className="text-lg font-semibold tracking-tight">{p.name}</h3>
              <p className="mt-2 text-sm text-muted">{p.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => {
                  const c = tagColor(t);
                  return (
                    <li
                      key={t}
                      className="rounded-full border px-2.5 py-0.5 text-[11px]"
                      style={{
                        background: `color-mix(in oklab, ${c} 12%, transparent)`,
                        borderColor: `color-mix(in oklab, ${c} 30%, transparent)`,
                        color: c,
                      }}
                    >
                      {t}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="relative mt-6 flex items-center gap-3 text-sm">
              {p.href ? (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-fg underline-offset-4 hover:underline"
                >
                  Visit
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : null}
              {p.repo ? (
                <a
                  href={`https://github.com/${p.repo}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-muted hover:text-fg"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  {p.repo}
                </a>
              ) : null}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
