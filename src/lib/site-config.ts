export interface CategoryConfig {
  name: string;
  slug: string;
  description: string;
  badgeClass: string;
}

export const CATEGORIES: CategoryConfig[] = [
  {
    name: "Productivity",
    slug: "productivity",
    description:
      "Practical AI shortcuts to automate repetitive tasks, summarize meetings, and reclaim hours every week.",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    name: "Business & Career",
    slug: "business-and-career",
    description:
      "Prompts for resumes, LinkedIn profiles, client outreach, sales proposals, and small-business operations.",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    name: "Content Creation",
    slug: "content-creation",
    description:
      "Frameworks to plan editorial calendars, video scripts, newsletters, and human-sounding copy fast.",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  {
    name: "AI Tools",
    slug: "ai-tools",
    description:
      "Side-by-side comparisons and hands-on guides for ChatGPT, Claude, Gemini, Perplexity, and AI workflows.",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
  },
];

export const SITE_CONFIG = {
  name: "Promptly Simple",
  tagline: "Practical AI prompts, without the fluff.",
  description:
    "Clear tutorials, side-by-side comparisons, and copy-paste prompts tested in real workflows for ChatGPT, Claude, and Gemini.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://promptlysimple.com").replace(
    /\/+$/,
    ""
  ),
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "jonatastecx@gmail.com",
  locale: "en_US",
  language: "en-US",
  twitterHandle: "@promptlysimple",
};

export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function getCategoryBySlug(slug: string): CategoryConfig | undefined {
  return CATEGORIES.find((cat) => cat.slug === slug);
}

export function getCategoryByName(name: string): CategoryConfig | undefined {
  const normalized = slugify(name);
  return CATEGORIES.find(
    (cat) => cat.slug === normalized || slugify(cat.name) === normalized
  );
}

export function formatDateEN(isoDate: string): string {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("T")[0].split("-");
  if (!year || !month || !day) return isoDate;
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
