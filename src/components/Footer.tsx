import Link from "next/link";
import { Sparkles } from "lucide-react";
import { CATEGORIES, SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-gray-200 bg-gray-50/70">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-gray-900"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-brand-blue text-white">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="text-base font-bold tracking-tight">
                Promptly <span className="text-brand-blue">Simple</span>
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-600">
              {SITE_CONFIG.description}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-900">
              Categories
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/?category=${cat.slug}#articles`}
                    className="text-gray-600 transition hover:text-brand-blue"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-900">
              Company & Legal
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 transition hover:text-brand-blue"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-600 transition hover:text-brand-blue"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-gray-600 transition hover:text-brand-blue"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-gray-600 transition hover:text-brand-blue"
                >
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link
                  href="/sitemap.xml"
                  className="text-gray-600 transition hover:text-brand-blue"
                >
                  Sitemap
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-gray-200 pt-6 text-xs text-gray-500 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p>
            Practical AI education. Always review AI-generated outputs before critical business or legal decisions.
          </p>
        </div>
      </div>
    </footer>
  );
}
