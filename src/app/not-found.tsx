import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 text-3xl font-extrabold text-gray-900">
        We couldn&apos;t find that guide
      </h1>
      <p className="mt-3 text-sm text-gray-600">
        The link may have moved or been updated. Explore our latest AI prompt playbooks from the homepage.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-blueDark"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>
    </div>
  );
}
