// Edit this file to customize the site content.
// Everything here is a plain TS object — no code changes needed.

export const profile = {
  name: "Rifat Hasan",
  shortName: "Rifat",
  tagline: "AI engineer & indie builder",
  bio:
    "I build AI agents, trading bots, and full-stack apps. Currently focused on autonomous agents that scan the web, rank signals, and push actionable insight to Telegram. Open to collaborations.",
  location: "Bangladesh",
  email: "rifathasanm24@gmail.com",
  avatarInitials: "RH",
  resumeUrl: "", // e.g. "/resume.pdf" once you drop a file in /public
} as const;

export const socials = [
  { label: "GitHub", href: "https://github.com/rifat258000", icon: "github" },
  { label: "X / Twitter", href: "https://x.com/", icon: "twitter" },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" },
  { label: "Email", href: "mailto:rifathasanm24@gmail.com", icon: "mail" },
] as const;

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "Bash"],
  },
  {
    group: "AI / ML",
    items: ["LLM agents", "Ollama", "LangChain-ish", "RAG", "Prompt engineering"],
  },
  {
    group: "Web",
    items: ["Next.js", "React", "Tailwind CSS", "Node.js", "FastAPI"],
  },
  {
    group: "Infra",
    items: ["GitHub Actions", "Docker", "SQLite / Postgres", "Vercel", "Linux"],
  },
];

export const projects: {
  name: string;
  description: string;
  href?: string;
  repo?: string;
  tags: string[];
}[] = [
  {
    name: "Twitter Contest & AI Event Agent",
    description:
      "Autonomous agent that scans Twitter/X every 30 min for meme contests and AI hackathons, ranks them by engagement, and posts the top ones to Telegram. Runs free on GitHub Actions.",
    href: "https://github.com/rifat258000/twitter-contest-agent",
    repo: "rifat258000/twitter-contest-agent",
    tags: ["Python", "RapidAPI", "Telegram", "GitHub Actions"],
  },
  {
    name: "Project Two",
    description:
      "Replace this with a second project. Add as many as you want in src/data/content.ts.",
    tags: ["Placeholder"],
  },
  {
    name: "Project Three",
    description: "Another placeholder project. Swap in anything you want to showcase.",
    tags: ["Placeholder"],
  },
];

export const experience: {
  role: string;
  org: string;
  period: string;
  summary: string;
}[] = [
  {
    role: "Indie Builder",
    org: "Self-directed",
    period: "2024 — present",
    summary:
      "Shipping AI agents and small products end-to-end. Focus on autonomous pipelines, Telegram/Discord integrations, and low-cost deploys.",
  },
  {
    role: "Developer",
    org: "Freelance",
    period: "2022 — 2024",
    summary:
      "Built websites, automation scripts, and data tools for small businesses. Placeholder — replace with your real history.",
  },
];

export const testimonials: { quote: string; name: string; role: string }[] = [
  {
    quote:
      "Rifat shipped a working AI agent for us in under a day and documented it better than our own engineers. Rare combination of speed and rigor.",
    name: "Placeholder Client",
    role: "Founder, ExampleCo",
  },
  {
    quote:
      "Clear communicator, pragmatic technical choices, and pushed back on things that didn't make sense. Would hire again.",
    name: "Placeholder Collaborator",
    role: "Tech lead, AnotherCo",
  },
];

export const posts: { title: string; date: string; excerpt: string; href: string }[] = [
  {
    title: "Building a Twitter contest agent for free",
    date: "2026-04-24",
    excerpt:
      "What works and what doesn't when scraping Twitter on a zero-dollar budget in 2026: twscrape, Nitter, RapidAPI, and Cloudflare's opinions.",
    href: "#",
  },
  {
    title: "Deploying a Python cron for free on GitHub Actions",
    date: "2026-04-20",
    excerpt:
      "How to run a background job every 30 minutes with persistent state, without paying a cent for a server.",
    href: "#",
  },
];
