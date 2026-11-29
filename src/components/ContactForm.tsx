"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Editorial Question");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");

  const webhookUrl = process.env.NEXT_PUBLIC_CONTACT_WEBHOOK_URL?.trim() || "";
  const targetEmail = SITE_CONFIG.contactEmail;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setFeedback("Please fill in your name, email address, and message.");
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      if (webhookUrl) {
        const response = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "contact",
            to: targetEmail,
            name: name.trim(),
            email: email.trim(),
            subject,
            message: message.trim(),
            timestamp: new Date().toISOString(),
          }),
        });

        if (!response.ok) {
          throw new Error("Failed to send message.");
        }
      } else {
        const response = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              name: name.trim(),
              email: email.trim(),
              subject,
              message: message.trim(),
              _replyto: email.trim(),
              _subject: `[Promptly Simple] ${subject} — ${name.trim()}`,
              _template: "table",
              _captcha: "false",
            }),
          }
        );

        const data = await response.json().catch(() => null);
        if (
          !response.ok ||
          (data && data.success !== true && data.success !== "true")
        ) {
          throw new Error(data?.message || "Unable to deliver email.");
        }
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        "We couldn't send your message automatically right now. Please try again in a moment."
      );
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
        <CheckCircle2
          className="mx-auto h-10 w-10 text-brand-emerald"
          aria-hidden="true"
        />
        <h3 className="mt-3 text-lg font-bold text-gray-900">
          Message sent successfully
        </h3>
        <p className="mt-1.5 text-sm text-gray-700">
          Thanks for reaching out! Our editorial team will reply within 2 business days.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 rounded-lg border border-emerald-300 bg-white px-4 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-50"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-gray-900"
          >
            Full name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g., Alex Morgan"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-gray-900"
          >
            Email address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-sm font-semibold text-gray-900"
        >
          Subject
        </label>
        <select
          id="contact-subject"
          name="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        >
          <option value="Editorial Question">Editorial Question or Topic Suggestion</option>
          <option value="Technical Correction">Technical Correction in a Guide/Prompt</option>
          <option value="Partnerships & Sponsorships">Partnerships & Advertising</option>
          <option value="Privacy & Data Request">Privacy & Data Request (GDPR/CCPA)</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-gray-900"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          placeholder="How can we help?"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
      </div>

      {status === "error" && feedback && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
          {feedback}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center gap-2 rounded-xl bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-blueDark disabled:opacity-60"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>{status === "loading" ? "Sending..." : "Send message"}</span>
      </button>
    </form>
  );
}
