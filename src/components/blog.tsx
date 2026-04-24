import { Section } from "./section";
import { posts } from "@/data/content";
import { ArrowUpRight } from "lucide-react";

export function Blog() {
  return (
    <Section id="blog" eyebrow="Writing" title="Notes & posts.">
      <ul className="divide-y divide-border rounded-2xl border border-border bg-subtle/60">
        {posts.map((p) => (
          <li key={p.title}>
            <a
              href={p.href}
              className="group flex flex-col gap-1 px-6 py-5 transition hover:bg-fg/5 md:flex-row md:items-center md:justify-between"
            >
              <div>
                <h3 className="text-base font-medium tracking-tight">{p.title}</h3>
                <p className="mt-1 text-sm text-muted">{p.excerpt}</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted md:ml-6">
                <time>{p.date}</time>
                <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </div>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
