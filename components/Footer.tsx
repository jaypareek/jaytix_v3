import Image from "next/image";
import Link from "next/link";
import { OFFICES, SERVICES, SITE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="mt-28 border-t border-slate-800 bg-[#070e1a] text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-4">
        <div>
          <span className="inline-block rounded-xl bg-white px-3.5 py-2 shadow-sm">
            <Image
              src={SITE.logo}
              alt="JaytiX"
              width={132}
              height={38}
              className="h-9 w-auto object-contain"
            />
          </span>
          <p className="mt-4 text-sm text-slate-400">
            Company structuring, marketing, financial consultancy and tech &amp; blockchain services for businesses worldwide.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Services</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link className="hover:text-white" href={`/services/${s.slug}`}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Company</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
            <li><Link className="hover:text-white" href="/">Home</Link></li>
            <li><Link className="hover:text-white" href="/services">All Services</Link></li>
            <li><Link className="hover:text-white" href="/about">About JaytiX</Link></li>
            <li><Link className="hover:text-white" href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Our offices</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
            {OFFICES.map((o) => (
              <li key={o.city}>{o.city}, {o.country}</li>
            ))}
            <li>
              <a className="font-semibold text-teal-400 hover:underline" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="border-t border-slate-800 py-6 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} JaytiX. All rights reserved. · Dubai, UAE &amp; India
      </p>
    </footer>
  );
}
