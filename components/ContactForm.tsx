"use client";
import { useState } from "react";
import { SITE } from "@/lib/data";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (r.status === 503) {
        // Fallback to direct mailto when RESEND_API_KEY is not yet configured
        const subject = encodeURIComponent(`Website enquiry: ${String(data.service || "General")}`);
        const body = encodeURIComponent(
          `Name: ${String(data.name || "")}\nEmail: ${String(data.email || "")}\nService: ${String(data.service || "")}\n\n${String(data.message || "")}`
        );
        window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
        setState("ok");
        return;
      }
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error ?? "Could not send your message.");
      setState("ok");
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Could not send your message.");
      setState("error");
    }
  }

  if (state === "ok") {
    return (
      <div role="status" className="rounded-2xl border border-accent/40 bg-panel p-8">
        <p className="h-display text-2xl">Message sent</p>
        <p className="mt-2 text-muted">We will reply within one business day.</p>
      </div>
    );
  }

  const field = "mt-2 w-full rounded-xl border border-line bg-ink px-4 py-3 text-text placeholder:text-muted/60";
  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-3xl border border-line bg-panel p-8 shadow-sm">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block text-sm font-semibold">
          Name
          <input name="name" required maxLength={120} autoComplete="name" className={field} />
        </label>
        <label className="block text-sm font-semibold">
          Email
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
        </label>
      </div>
      <label className="block text-sm font-semibold">
        Service
        <select name="service" className={field} defaultValue="">
          <option value="" disabled>Choose a service line</option>
          <option value="Company Structuring">Company Structuring</option>
          <option value="Marketing Services">Marketing Services</option>
          <option value="Financial Consultancy">Financial Consultancy</option>
          <option value="Tech & Blockchain">Tech &amp; Blockchain</option>
          <option value="Not sure yet">Not sure yet</option>
        </select>
      </label>
      <label className="block text-sm font-semibold">
        How can we help?
        <textarea name="message" required rows={5} maxLength={4000} className={field} />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button disabled={state === "sending"} className="sheen w-full rounded-full px-7 py-3.5 font-semibold text-white disabled:opacity-60">
        {state === "sending" ? "Sending..." : "Send message"}
      </button>
      {state === "error" && (
        <p role="alert" className="text-sm text-red-600">
          {msg} You can also email us directly at {SITE.email}.
        </p>
      )}
    </form>
  );
}
