import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ServiceCapabilities from "@/components/ServiceCapabilities";
import { SERVICES } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  return s ? { title: s.title, description: s.short, alternates: { canonical: `/services/${s.slug}` } } : {};
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();

  return (
    <div className="mx-auto max-w-6xl px-5 pt-16">
      <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#1746d6]">{s.tag} · Dubai &amp; India</p>
          <h1 className="h-display mt-3 max-w-3xl text-4xl md:text-6xl">{s.title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            {s.short} {s.long}
          </p>
          <Link href="/contact" className="sheen mt-8 inline-block rounded-full px-7 py-3.5 font-semibold text-white">
            Book a consultation
          </Link>
        </div>
        <div className="overflow-hidden rounded-3xl border border-line bg-panel p-3 shadow-sm">
          <Image
            src={s.image}
            alt={s.title}
            width={1200}
            height={896}
            priority
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
        </div>
      </div>

      <div className="mt-16 grid items-start gap-12 lg:grid-cols-[1.35fr_0.85fr]">
        <div>
          <ServiceCapabilities covers={s.covers} />

          {s.extras && s.extras.length > 0 && (
            <div className="mt-10 space-y-6">
              {s.extras.map(([heading, chips]) => (
                <div key={heading} className="rounded-2xl border border-line bg-panel p-6">
                  <h3 className="h-display text-lg">{heading}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {chips.map((chip) => (
                      <li key={chip} className="rounded-full border border-line bg-ink px-3.5 py-1.5 text-xs font-semibold text-text">
                        {chip}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        <aside className="rounded-3xl bg-[#0a1522] p-8 text-white shadow-xl">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-300">Execution Process</span>
          <h2 className="h-display mt-2 text-2xl">How we work</h2>
          <ol className="mt-6 space-y-4">
            {s.steps.map((step, i) => (
              <li key={step} className="flex items-start gap-3.5 border-t border-white/10 pt-4 first:border-t-0 first:pt-0">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1746d6] text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span className="text-sm text-slate-200">{step}</span>
              </li>
            ))}
          </ol>
          <Link href="/contact" className="sheen mt-8 block w-full rounded-full py-3.5 text-center font-semibold text-white">
            Enquire about {s.title}
          </Link>
        </aside>
      </div>

      <nav aria-label="Other services" className="mt-20 border-t border-line pt-8">
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted">Other service lines</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {SERVICES.filter((x) => x.slug !== s.slug).map((x) => (
            <li key={x.slug}>
              <Link href={`/services/${x.slug}`} className="inline-block rounded-full border border-line bg-panel px-5 py-2.5 text-sm font-semibold transition-colors hover:border-[#1746d6]">
                {x.title} &rarr;
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
