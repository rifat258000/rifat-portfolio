import { cn } from "@/lib/cn";

const eyebrowColor: Record<string, string> = {
  about: "text-[rgb(var(--c-blue))]",
  skills: "text-[rgb(var(--c-violet))]",
  projects: "text-[rgb(var(--c-pink))]",
  experience: "text-[rgb(var(--c-amber))]",
  testimonials: "text-[rgb(var(--c-teal))]",
  writing: "text-[rgb(var(--c-green))]",
  contact: "text-[rgb(var(--c-blue))]",
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const key = (eyebrow ?? "").toLowerCase();
  const color = eyebrowColor[key] ?? "text-accent";
  return (
    <section id={id} className={cn("px-6 py-20 md:py-28", className)}>
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 max-w-2xl">
          {eyebrow ? (
            <p className={cn("mb-2 text-xs font-medium uppercase tracking-[0.2em]", color)}>
              {eyebrow}
            </p>
          ) : null}
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 text-pretty text-muted md:text-lg">{description}</p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
