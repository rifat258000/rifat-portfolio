import { Section } from "./section";
import { skills } from "@/data/content";

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tools I reach for."
      description="Grouped by domain. Comfortable learning whatever the problem needs."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {skills.map((group) => (
          <div
            key={group.group}
            className="rounded-2xl border border-border bg-subtle/60 p-5"
          >
            <h3 className="mb-3 text-sm font-semibold tracking-tight">{group.group}</h3>
            <ul className="flex flex-wrap gap-2">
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
        ))}
      </div>
    </Section>
  );
}
