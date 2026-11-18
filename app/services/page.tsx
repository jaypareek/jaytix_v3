import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore JaytiX's 4 core service lines and 48 capabilities across Company Structuring, Marketing, Financial Consultancy and Tech & Blockchain.",
  alternates: { canonical: "/services" },
};

export default function ServicesIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-16">
      <p className="text-xs font-bold uppercase tracking-wider text-[#1746d6]">All Service Lines · Dubai &amp; India</p>
      <h1 className="h-display mt-3 max-w-3xl text-4xl md:text-6xl">
        Everything your business needs, under one roof
      </h1>
      <p className="mt-5 max-w-2xl text-lg text-muted">
        Select a service line below to inspect all 12 capabilities, target industries, and our step-by-step execution framework.
      </p>

      <ul className="mt-12 grid gap-8 md:grid-cols-2">
        {SERVICES.map((s) => (
          <li key={s.slug} className="group overflow-hidden rounded-3xl border border-line bg-panel shadow-sm transition-all hover:border-[#1746d6]">
            <div className="aspect-[16/9] overflow-hidden bg-slate-900">
              <Image
                src={s.image}
                alt={s.title}
                width={1200}
                height={675}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-7">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1746d6]">{s.tag}</p>
              <h2 className="h-display mt-2 text-2xl">{s.title}</h2>
              <p className="mt-2 text-sm text-muted">{s.short} {s.long}</p>
              <Link href={`/services/${s.slug}`} className="sheen mt-6 inline-block rounded-full px-6 py-2.5 text-sm font-semibold text-white">
                Explore {s.title} ({s.covers.length} capabilities) &rarr;
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
