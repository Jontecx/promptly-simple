import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn how Promptly Simple creates, tests, and publishes practical AI prompts and workflows for everyday professionals and founders.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="border-b border-gray-200 pb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-brand-blue">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Editorial Mission
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          About {SITE_CONFIG.name}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-gray-600 sm:text-lg">
          We turn complex AI capabilities into clear, repeatable workflows anyone can copy and apply in minutes.
        </p>
      </header>

      <div className="mt-10 space-y-8 text-base leading-relaxed text-gray-700">
        <section>
          <h2 className="text-xl font-bold text-gray-900">Why we built Promptly Simple</h2>
          <p className="mt-3">
            Most AI advice online falls into one of two extremes: vague one-line tricks that produce generic output, or dense technical papers meant for machine learning engineers. <strong>Promptly Simple</strong> sits right in the middle—built for operators, creators, managers, and small-business owners who want reliable output on the first try.
          </p>
        </section>

        <section className="rounded-2xl border border-gray-200 bg-slate-50/70 p-6">
          <h2 className="text-lg font-bold text-gray-900">How we test every prompt</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {[
              "Tested across modern models (ChatGPT, Claude, and Gemini) before publication.",
              "Written with clear placeholders in [brackets] so you know exactly what context to swap in.",
              "Structured around role, constraints, output format, and quality checks—not filler buzzwords.",
              "Updated as AI models evolve so older guides stay accurate and practical.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-emerald" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900">Editorial Independence</h2>
          <p className="mt-3">
            All guides and prompt templates on {SITE_CONFIG.name} are completely free to read and copy. Our publication is supported by privacy-respecting display advertising (Google AdSense) and does not sell access to reader emails or paywall core playbooks.
          </p>
        </section>

        <div className="flex flex-wrap gap-3 pt-4">
          <Link
            href="/#articles"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-blue px-5 py-3 text-sm font-semibold text-white hover:bg-brand-blueDark"
          >
            Browse Prompt Playbooks <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50"
          >
            Contact Editorial Team
          </Link>
        </div>
      </div>
    </div>
  );
}
