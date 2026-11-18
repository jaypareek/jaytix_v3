import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/data";

export const metadata: Metadata = { title: "Contact", description: "Book a consultation with JaytiX." };

export default function Contact() {
  return (
    <div className="mx-auto grid max-w-6xl gap-16 px-5 pt-24 md:grid-cols-[1fr_1.1fr]">
      <div>
        <h1 className="h-display text-5xl md:text-6xl">Book a consultation</h1>
        <p className="mt-6 text-muted">Share a few details and the right team will get back to you. Prefer email? Write to <a className="text-accent underline-offset-4 hover:underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      </div>
      <ContactForm />
    </div>
  );
}
