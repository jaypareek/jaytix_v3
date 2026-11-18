"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE } from "@/lib/data";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/services/structuring", label: "Structuring" },
  { href: "/services/marketing", label: "Marketing" },
  { href: "/services/finance", label: "Finance" },
  { href: "/services/blockchain", label: "Tech & Blockchain" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/95 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
        <Link href="/" aria-label="JaytiX home" onClick={() => setOpen(false)} className="flex items-center">
          <Image
            src={SITE.logo}
            alt="JaytiX"
            width={140}
            height={44}
            priority
            className="h-10 w-auto object-contain"
          />
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-6 text-sm font-semibold text-muted lg:flex">
          {NAV.map((n) => {
            const active = pathname === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`transition-colors hover:text-[#1746d6] ${active ? "text-[#1746d6] font-bold" : ""}`}
              >
                {n.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="sheen rounded-full px-6 py-2.5 font-semibold text-white transition-transform hover:scale-[1.03]"
          >
            Book a consultation
          </Link>
        </nav>
        <button
          type="button"
          className="rounded-lg border border-line px-3.5 py-2 text-sm font-semibold lg:hidden"
          aria-expanded={open}
          aria-controls="mnav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="mnav" aria-label="Mobile" className="border-t border-line bg-ink px-5 py-4 lg:hidden">
          <ul className="space-y-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="block py-2 text-base font-medium hover:text-[#1746d6]"
                >
                  {n.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="sheen inline-block rounded-full px-5 py-2.5 font-semibold text-white"
              >
                Book a consultation
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
