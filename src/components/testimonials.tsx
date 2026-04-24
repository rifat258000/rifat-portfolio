import { Section } from "./section";
import { testimonials } from "@/data/content";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <Section
      id="testimonials"
      eyebrow="Testimonials"
      title="What collaborators say."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="rounded-2xl border border-border bg-subtle/60 p-6"
          >
            <Quote className="h-5 w-5 text-accent" />
            <blockquote className="mt-4 text-pretty text-base text-fg">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-5 text-sm text-muted">
              <span className="font-medium text-fg">{t.name}</span> · {t.role}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
