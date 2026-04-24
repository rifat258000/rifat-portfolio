import { Section } from "./section";
import { profile } from "@/data/content";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Shipping small products, end-to-end."
      description={profile.bio}
    >
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Based in", value: profile.location },
          { label: "Email", value: profile.email },
          { label: "Open to", value: "Contract & collab" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-border bg-subtle/60 p-5"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-muted">{item.label}</p>
            <p className="mt-2 text-sm font-medium">{item.value}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
