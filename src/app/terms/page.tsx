import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms governing the use of AI prompts, editorial guides, and materials published on Promptly Simple.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
        Terms of Use
      </h1>
      <p className="mt-2 text-sm text-gray-500">
        Last updated: November 28, 2026
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-gray-700">
        <section>
          <h2 className="text-lg font-bold text-gray-900">1. Educational Purpose</h2>
          <p className="mt-2">
            All tutorials, workflows, and prompt templates published on <strong>{SITE_CONFIG.name}</strong> are provided for educational and productivity purposes only. They do not constitute legal, financial, tax, or medical advice.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">2. Using Our Prompt Templates</h2>
          <p className="mt-2">
            You are free to copy, adapt, and use our prompt templates in personal and commercial workflows. Republishing entire articles verbatim on external sites without permission is prohibited.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">3. AI Output Verification</h2>
          <p className="mt-2">
            Large language models may occasionally generate inaccurate or outdated statements. Always review and verify AI outputs before sending them to clients or making operational decisions.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">4. Affiliate Links &amp; Advertising Disclosure</h2>
          <p className="mt-2">
            To keep {SITE_CONFIG.name} free, our articles may include clearly labeled affiliate partner links (such as Notion) and advertisements served by Google AdSense or partner networks. If you sign up through an affiliate link, we may earn a commission at no extra cost to you. Editorial guides are independent and not influenced by affiliate partnerships.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">5. Contact</h2>
          <p className="mt-2">
            Questions about these Terms may be sent via our{" "}
            <Link href="/contact" className="text-brand-blue underline">
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
