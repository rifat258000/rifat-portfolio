import { Section } from "./section";
import { experience } from "@/data/content";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I've worked."
      description="Roles and independent work, most recent first."
    >
      <ol className="relative space-y-8 border-l border-border pl-6">
        {experience.map((e, i) => {
          const palette = [
            "rgb(var(--c-blue))",
            "rgb(var(--c-violet))",
            "rgb(var(--c-pink))",
            "rgb(var(--c-amber))",
            "rgb(var(--c-teal))",
          ];
          const c = palette[i % palette.length];
          return (
          <li key={e.role + e.org} className="relative">
            <span
              className="absolute -left-[31px] top-1 grid h-3 w-3 place-items-center rounded-full ring-4 ring-bg"
              style={{ background: c }}
              aria-hidden
            />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-semibold tracking-tight">
                {e.role} <span className="text-muted">· {e.org}</span>
              </h3>
              <p className="text-xs uppercase tracking-[0.15em] text-muted">{e.period}</p>
            </div>
            <p className="mt-2 text-sm text-muted">{e.summary}</p>
          </li>
          );
        })}
      </ol>
    </Section>
  );
}
