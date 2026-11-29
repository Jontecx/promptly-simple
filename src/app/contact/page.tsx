import type { Metadata } from "next";
import { Clock, MessageSquare, Shield } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach the Promptly Simple editorial team for questions, topic suggestions, partnerships, or privacy requests.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="border-b border-gray-200 pb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-brand-blue">
          <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
          Get in Touch
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Contact — {SITE_CONFIG.name}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-gray-600">
          Have a question about a prompt, an AI workflow you want us to test, partnership inquiries, or a privacy request? Send us a direct message below.
        </p>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="mb-5 text-xl font-bold text-gray-900">
              Send a direct message
            </h2>
            <ContactForm />
          </div>
        </div>

        <aside className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <div className="flex items-center gap-2.5 text-brand-emerald">
              <Clock className="h-5 w-5" aria-hidden="true" />
              <h3 className="text-base font-bold text-gray-900">
                Response Time
              </h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              Our editorial team reviews messages Monday through Friday during business hours and typically replies within <strong>2 business days</strong>.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <div className="flex items-center gap-2.5 text-gray-800">
              <Shield className="h-5 w-5 text-brand-blue" aria-hidden="true" />
              <h3 className="text-base font-bold text-gray-900">
                Privacy & Data Protection
              </h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              Information submitted through this form is used solely to answer your inquiry in compliance with GDPR and CCPA standards. We never sell or share your email address.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
