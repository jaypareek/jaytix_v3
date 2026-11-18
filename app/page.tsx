import Image from "next/image";
import Link from "next/link";
import Constellation from "@/components/Constellation";
import { OFFICES, REVIEWS, SERVICES, STEPS } from "@/lib/data";

const WORDS = "Structure, grow and future-proof your business".split(" ");

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-line">
        <Constellation />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_20%_30%,rgba(23,70,214,.08),transparent),radial-gradient(50%_50%_at_85%_20%,rgba(13,148,136,.10),transparent)]" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-[1.12fr_0.95fr]">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-panel px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1746d6]">
              Branches in Dubai and India · Global Network
            </p>
            <h1 className="h-display text-[clamp(2.4rem,5vw,4.25rem)]">
              {WORDS.map((w, i) => (
                <span key={i} className="rise mr-[0.25em]" style={{ animationDelay: `${i * 80}ms` }}>
                  {w}
                </span>
              ))}
              <span className="rise text-sheen" style={{ animationDelay: `${WORDS.length * 80}ms` }}>
                with JaytiX
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">
              One partner for company structuring, marketing, financial consultancy and technology &amp; blockchain. With branches in Dubai and India, we build around your goals and get you ready for global markets.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/services" className="sheen rounded-full px-7 py-3.5 font-semibold text-white transition-transform hover:scale-[1.03]">
                Explore our services
              </Link>
              <Link href="/contact" className="rounded-full border border-line bg-ink px-7 py-3.5 font-semibold transition-colors hover:border-[#1746d6]">
                Chat with an expert
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-line bg-panel p-4 shadow-lg">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-900">
              <Image
                src="/images/hero-finance.jpg"
                alt="JaytiX Corporate Structuring, Finance & Blockchain Architecture"
                width={1200}
                height={750}
                priority
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-label="JaytiX at a glance" className="border-b border-line bg-panel py-10">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 md:grid-cols-4">
          <div className="rounded-2xl border border-line bg-ink p-6 shadow-sm">
            <b className="h-display block text-3xl text-[#1746d6]">100,000+</b>
            <span className="mt-1 block text-sm text-muted">Clients served by our team</span>
          </div>
          <div className="rounded-2xl border border-line bg-ink p-6 shadow-sm">
            <b className="h-display block text-3xl">4 Pillars</b>
            <span className="mt-1 block text-sm text-muted">48 specialised capabilities</span>
          </div>
          <div className="rounded-2xl border border-line bg-ink p-6 shadow-sm">
            <b className="h-display block text-3xl">Dubai &amp; India</b>
            <span className="mt-1 block text-sm text-muted">Offices, with a global network</span>
          </div>
          <div className="rounded-2xl border border-line bg-ink p-6 shadow-sm">
            <b className="h-display block text-3xl">End-to-end</b>
            <span className="mt-1 block text-sm text-muted">From set-up to global scale</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-24" aria-labelledby="services-h">
        <h2 id="services-h" className="h-display max-w-2xl text-3xl md:text-5xl">
          Everything your business needs, under one roof
        </h2>
        <ul className="mt-12 grid gap-8 md:grid-cols-2">
          {SERVICES.map((s) => (
            <li key={s.slug} className="group overflow-hidden rounded-3xl border border-line bg-ink shadow-sm transition-all hover:border-[#1746d6]">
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
                <h3 className="h-display mt-2 text-2xl">{s.title}</h3>
                <p className="mt-2 text-sm text-muted">{s.short} {s.long}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {s.covers.slice(0, 4).map(([title]) => (
                    <span key={title} className="rounded-full border border-line bg-panel px-3 py-1 text-xs font-medium">
                      {title}
                    </span>
                  ))}
                </div>
                <Link href={`/services/${s.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#1746d6] hover:underline">
                  Explore all {s.covers.length} capabilities &rarr;
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-24" aria-labelledby="how-h">
        <h2 id="how-h" className="h-display max-w-2xl text-3xl md:text-5xl">How we work</h2>
        <ol className="mt-12 grid gap-6 md:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.t} className="rounded-2xl border border-line bg-panel p-7">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1746d6]">Step 0{i + 1}</span>
              <h3 className="h-display mt-3 text-xl">{s.t}</h3>
              <p className="mt-2 text-sm text-muted">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-24" aria-labelledby="reviews-h">
        <h2 id="reviews-h" className="h-display max-w-2xl text-3xl md:text-5xl">What our clients say</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <article key={r.role} className="rounded-2xl border border-line bg-panel p-7">
              <div className="mb-3 text-lg text-amber-500">{"★".repeat(r.stars)}</div>
              <p className="text-sm text-text">“{r.quote}”</p>
              <div className="mt-6 border-t border-line pt-4">
                <b className="block text-sm">{r.author}</b>
                <span className="text-xs text-muted">{r.role}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-24">
        <div className="relative overflow-hidden rounded-3xl bg-[#0a1522] p-10 text-white md:p-16">
          <h2 className="h-display relative max-w-2xl text-3xl md:text-5xl">Tell us what you are building</h2>
          <p className="relative mt-4 max-w-xl text-slate-300">
            Our teams in {OFFICES.map((o) => o.city).join(" and ")} will reply within one business day with a clear next step.
          </p>
          <Link href="/contact" className="sheen relative mt-8 inline-block rounded-full px-7 py-3.5 font-semibold text-white transition-transform hover:scale-[1.03]">
            Book a consultation
          </Link>
        </div>
      </section>
    </>
  );
}
