import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { INDUSTRY_SECTORS, CLIENT_ENGAGEMENTS, PRODUCT_SYSTEMS } from '@/data/content';
import { CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return INDUSTRY_SECTORS.map((s) => ({
    slug: s.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const sector = INDUSTRY_SECTORS.find((s) => s.slug === slug);
  if (!sector) return { title: 'Industry Not Found' };
  return {
    title: `${sector.name} Consulting & Solutions | Orizon Consulting Group`,
    description: sector.economicContext,
    alternates: { canonical: `/industries/${slug}` },
  };
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const sector = INDUSTRY_SECTORS.find((s) => s.slug === slug);

  if (!sector) {
    notFound();
  }

  const relatedEngagements = CLIENT_ENGAGEMENTS.filter((e) =>
    sector.selectedEngagementSlugs.includes(e.slug)
  );

  const relatedProducts = PRODUCT_SYSTEMS.filter((p) =>
    sector.relevantProductSlugs?.includes(p.slug)
  );

  return (
    <div className="flex flex-col w-full bg-navy-950">
      {/* HEADER & BREADCRUMB */}
      <section className="py-16 sm:py-24 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6">
            <Link href="/" className="hover:text-gold-400">Home</Link>
            <span>/</span>
            <Link href="/industries-experience" className="hover:text-gold-400">Industries</Link>
            <span>/</span>
            <span className="text-gold-500 font-semibold">{sector.name}</span>
          </nav>

          <div className="max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold">
              INDUSTRY SECTOR PROFILE
            </span>
            <h1 className="font-display font-medium text-4xl sm:text-6xl text-white tracking-tight mt-2">
              {sector.name}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed font-light">
              {sector.economicContext}
            </p>
          </div>
        </div>
      </section>

      {/* SECTOR CHALLENGES & REQUIREMENTS */}
      <section className="py-20 bg-navy-900 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Challenges */}
            <div className="p-8 rounded-lg bg-navy-950 border border-navy-800">
              <h3 className="font-display text-2xl text-white mb-4">
                Primary Industry Challenges
              </h3>
              <ul className="space-y-3">
                {sector.challenges.map((c, i) => (
                  <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500 mt-2 shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Requirements */}
            <div className="p-8 rounded-lg bg-navy-950 border border-navy-800">
              <h3 className="font-display text-2xl text-white mb-4">
                Organizational Capabilities Required
              </h3>
              <ul className="space-y-3">
                {sector.capabilitiesRequired.map((r, i) => (
                  <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-500 mt-1 shrink-0" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* RELEVANT CAPABILITIES */}
      <section className="py-20 bg-navy-950 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xs uppercase tracking-widest font-semibold text-gold-500 mb-2">
            Applicable Services
          </h2>
          <h3 className="font-display text-3xl text-white mb-8">
            How Orizon supports the {sector.name} sector.
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sector.relevantPractices.map((practiceName) => (
              <div key={practiceName} className="p-6 rounded bg-navy-900 border border-navy-800">
                <span className="text-xs font-mono text-gold-500 font-bold block mb-1">PRACTICE AREA</span>
                <h4 className="font-display text-xl text-white">{practiceName}</h4>
                <p className="text-xs text-slate-400 mt-2">
                  Targeted consulting advisory and operational structuring tailored for {sector.name} organizations.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RELEVANT PRODUCTS (GROWTH SYSTEMS) */}
      {relatedProducts.length > 0 && (
        <section className="py-20 bg-navy-900 border-b border-navy-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xs uppercase tracking-widest font-semibold text-gold-500 mb-2">
              Turnkey Growth Solutions
            </h2>
            <h3 className="font-display text-3xl text-white mb-8">
              Relevant specialized systems for {sector.name}.
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProducts.map((p) => (
                <div key={p.slug} className="p-8 rounded-lg bg-navy-950 border border-gold-500/40 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold">
                      GROWTH SYSTEM
                    </span>
                    <h4 className="font-display text-2xl text-white mt-1">{p.title}</h4>
                    <p className="text-xs text-slate-300 mt-3 leading-relaxed">{p.problemAddressed}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-navy-800">
                    <Link
                      href={`/products/${p.slug}`}
                      className="text-xs font-semibold text-gold-400 hover:text-gold-300 inline-flex items-center gap-1"
                    >
                      Explore {p.title} Architecture <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SELECTED CASE STUDIES */}
      {relatedEngagements.length > 0 && (
        <section className="py-20 bg-navy-950 border-b border-navy-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xs uppercase tracking-widest font-semibold text-gold-500 mb-2">
              Track Record
            </h2>
            <h3 className="font-display text-3xl text-white mb-8">
              Selected {sector.name} engagements.
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedEngagements.map((e) => (
                <div key={e.slug} className="p-6 rounded bg-navy-900 border border-navy-800">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-500">
                    {e.clientName}
                  </span>
                  <h4 className="font-display text-xl text-white mt-1">{e.title}</h4>
                  <p className="text-xs text-slate-300 mt-2">{e.executiveSummary}</p>
                  <div className="mt-6 pt-4 border-t border-navy-800">
                    <Link
                      href={`/engagements/${e.slug}`}
                      className="text-xs font-semibold text-gold-400 hover:text-gold-300 inline-flex items-center gap-1"
                    >
                      Read Engagement Details <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 bg-navy-950 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h3 className="font-display text-3xl text-white">
            Discuss your requirement in {sector.name}.
          </h3>
          <p className="text-sm text-slate-400 mt-2">
            Schedule an initial consultation to diagnose your organization&apos;s specific challenges.
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-12 px-7 text-xs font-semibold uppercase tracking-wider text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm"
            >
              Consult On {sector.name}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

