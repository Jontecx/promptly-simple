import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Promptly Simple handles cookies, Google AdSense advertising, analytics, and contact inquiries.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-gray-500">
        Last updated: November 28, 2026
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-gray-700">
        <section>
          <h2 className="text-lg font-bold text-gray-900">1. Overview</h2>
          <p className="mt-2">
            At <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.url}), your privacy matters. You can read and copy all prompt guides without creating an account.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">2. Information We Collect</h2>
          <p className="mt-2">
            We only collect personal details (such as your name and email address) when you voluntarily submit a message via our{" "}
            <Link href="/contact" className="text-brand-blue underline">
              Contact page
            </Link>
            . Standard technical logs (browser type, referring URL, approximate region) may be processed by our hosting infrastructure for security and aggregate analytics.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">3. Google AdSense & Cookies</h2>
          <p className="mt-2">
            Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google&apos;s use of advertising cookies (including the DoubleClick DART cookie) enables it and its partners to serve ads tailored to your interests.
          </p>
          <p className="mt-2">
            You may opt out of personalized advertising by visiting{" "}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noreferrer"
              className="text-brand-blue underline"
            >
              Google Ads Settings
            </a>{" "}
            or managing cookie preferences in your browser.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">4. GDPR & CCPA Rights</h2>
          <p className="mt-2">
            Depending on your jurisdiction, you have the right to request access, correction, or deletion of any personal information sent via our contact form. Submit requests anytime via our{" "}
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
