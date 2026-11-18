import type { Metadata } from "next";
import Image from "next/image";
import { OFFICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: "JaytiX is a single partner for structuring, marketing, finance and technology, with branches in Dubai and India.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-16">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1746d6]">About JaytiX</span>
          <h1 className="h-display mt-3 max-w-3xl text-4xl md:text-6xl">A strong team with solid backgrounds</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            JaytiX is built by a strong team of professionals with solid backgrounds in corporate law and structuring, finance and accounting, marketing, and technology. Together, our team has served more than 100,000 clients.
          </p>
          <p className="mt-4 max-w-2xl text-base text-muted">
            We combine that depth of experience with a hands-on approach, so you work with people who have done this many times before and who treat your business as if it were their own.
          </p>
        </div>
        <div className="overflow-hidden rounded-3xl border border-line bg-[#0a1522] p-8 text-white shadow-lg">
          <b className="h-display block text-5xl md:text-6xl">100,000+</b>
          <span className="mt-2 block text-lg text-slate-300">
            clients served by our multidisciplinary team across Dubai, India and global markets
          </span>
        </div>
      </div>

      <h2 className="h-display mt-20 text-3xl">Our International Branches</h2>
      <ul className="mt-8 grid gap-8 md:grid-cols-2">
        {OFFICES.map((o) => (
          <li key={o.city} className="overflow-hidden rounded-3xl border border-line bg-panel">
            <Image
              src={o.image}
              alt={`${o.city} Office`}
              width={1200}
              height={675}
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1746d6]">{o.country}</span>
              <h3 className="h-display mt-2 text-2xl">{o.city}</h3>
              <p className="mt-1 text-sm font-semibold text-teal-700">{o.role}</p>
              <p className="mt-3 text-sm text-muted">{o.details}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
