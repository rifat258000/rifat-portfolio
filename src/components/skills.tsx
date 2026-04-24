import { Section } from "./section";
import { skills } from "@/data/content";

const accents = [
  { ring: "rgb(var(--c-blue))", tint: "rgb(var(--c-blue) / 0.12)" },
  { ring: "rgb(var(--c-violet))", tint: "rgb(var(--c-violet) / 0.12)" },
  { ring: "rgb(var(--c-pink))", tint: "rgb(var(--c-pink) / 0.12)" },
  { ring: "rgb(var(--c-amber))", tint: "rgb(var(--c-amber) / 0.12)" },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tools I reach for."
      description="Grouped by domain. Comfortable learning whatever the problem needs."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {skills.map((group, i) => {
          const a = accents[i % accents.length];
          return (
            <div
              key={group.group}
              className="relative overflow-hidden rounded-2xl border border-border bg-subtle/60 p-5"
            >
              <div
                className="absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl"
                style={{ background: a.tint }}
                aria-hidden
              />
              <h3 className="relative mb-3 text-sm font-semibold tracking-tight">
                <span
                  className="mr-2 inline-block h-2 w-2 rounded-full align-middle"
                  style={{ background: a.ring }}
                />
                {group.group}
              </h3>
              <ul className="relative flex flex-wrap gap-2">
                {group.items.map((i) => (
                  <li
                    key={i}
                    className="rounded-full border border-border bg-bg px-3 py-1 text-xs text-muted"
                  >
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
