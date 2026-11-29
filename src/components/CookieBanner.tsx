"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, Settings, ShieldCheck, X } from "lucide-react";

interface CookieConsentState {
  essential: boolean;
  analytics: boolean;
  advertising: boolean;
  updatedAt: string;
}

const STORAGE_KEY = "promptly_simple_cookie_consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [advertising, setAdvertising] = useState(true);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const savePreferences = (consent: CookieConsentState) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
    } catch {
      // Ignore storage error
    }
    setVisible(false);
    setShowSettings(false);
  };

  const handleAcceptAll = () => {
    savePreferences({
      essential: true,
      analytics: true,
      advertising: true,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleSaveCustom = () => {
    savePreferences({
      essential: true,
      analytics,
      advertising,
      updatedAt: new Date().toISOString(),
    });
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie and Privacy Notice"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-4xl rounded-2xl border border-gray-200 bg-white/95 p-4 shadow-xl backdrop-blur sm:p-5"
    >
      {!showSettings ? (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-brand-blue">
              <Cookie className="h-4 w-4" aria-hidden="true" />
            </span>
            <p className="text-xs leading-relaxed text-gray-700 sm:text-sm">
              We use essential, analytics, and advertising cookies (including Google AdSense DART cookies) to improve your experience and keep{" "}
              <strong className="font-semibold text-gray-900">
                Promptly Simple
              </strong>{" "}
              free. By continuing, you agree to our{" "}
              <Link
                href="/privacy"
                className="font-medium text-brand-blue underline underline-offset-2 hover:text-brand-blueDark"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-nowrap">
            <button
              type="button"
              onClick={() => setShowSettings(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-xs font-semibold text-gray-800 transition hover:bg-gray-50"
            >
              <Settings className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Preferences</span>
            </button>
            <button
              type="button"
              onClick={handleAcceptAll}
              className="rounded-lg bg-brand-blue px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-blueDark"
            >
              Accept All
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-brand-emerald" aria-hidden="true" />
              <h3 className="text-sm font-bold text-gray-900">
                Cookie Preferences
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setShowSettings(false)}
              aria-label="Close cookie preferences"
              className="rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 text-xs">
            <label className="flex items-start gap-2 rounded-xl border border-gray-200 bg-gray-50 p-3">
              <input type="checkbox" checked disabled className="mt-0.5 accent-brand-blue" />
              <span>
                <strong className="block text-gray-900">Essential</strong>
                Required for core navigation and preferences.
              </span>
            </label>
            <label className="flex items-start gap-2 rounded-xl border border-gray-200 bg-white p-3 cursor-pointer">
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="mt-0.5 accent-brand-blue"
              />
              <span>
                <strong className="block text-gray-900">Analytics</strong>
                Helps us see which prompt guides readers find most helpful.
              </span>
            </label>
            <label className="flex items-start gap-2 rounded-xl border border-gray-200 bg-white p-3 cursor-pointer">
              <input
                type="checkbox"
                checked={advertising}
                onChange={(e) => setAdvertising(e.target.checked)}
                className="mt-0.5 accent-brand-blue"
              />
              <span>
                <strong className="block text-gray-900">Advertising</strong>
                Allows Google AdSense to display relevant ads.
              </span>
            </label>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={handleSaveCustom}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-xs font-semibold text-gray-800 hover:bg-gray-50"
            >
              Save Preferences
            </button>
            <button
              type="button"
              onClick={handleAcceptAll}
              className="rounded-lg bg-brand-blue px-4 py-2 text-xs font-semibold text-white hover:bg-brand-blueDark"
            >
              Accept All
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
