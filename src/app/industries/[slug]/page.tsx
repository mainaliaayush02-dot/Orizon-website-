import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SectionHeader from '@/components/common/SectionHeader';
import { INDUSTRY_SECTORS, CLIENT_ENGAGEMENTS, PRODUCT_SYSTEMS } from '@/data/content';
import { CheckCircle2, ArrowRight } from 'lucide-react';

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
    <div className="flex flex-col w-full bg-white text-ink">
      {/* HEADER & BREADCRUMB (MIDNIGHT #0E1624) */}
      <section className="py-12 lg:py-16 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-300 mb-6">
            <Link href="/" className="hover:text-gold-400">Home</Link>
            <span>/</span>
            <Link href="/industries-experience" className="hover:text-gold-400">Industries</Link>
            <span>/</span>
            <span className="text-gold-500 font-semibold">{sector.name}</span>
          </nav>

          <div className="max-w-[70ch]">
            <span className="text-xs font-sans uppercase tracking-[0.12em] text-gold-500 font-semibold">
              Industry Sector Profile
            </span>
            <h1 className="font-display font-semibold text-[36px] md:text-[56px] text-white tracking-[0.02em] leading-[1.15] mt-2">
              {sector.name}
            </h1>
            <p className="mt-4 text-base text-slate-200 leading-[1.7] font-normal">
              {sector.economicContext}
            </p>
          </div>
        </div>
      </section>

      {/* SECTOR CHALLENGES & REQUIREMENTS (WHITE #FFFFFF) */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 sm:p-8 rounded-sm bg-pearl border border-slate-200 border-t-4 border-t-gold-700">
              <h2 className="font-sans text-lg sm:text-xl font-semibold uppercase tracking-[0.06em] text-ink mb-4">
                Primary Industry Challenges
              </h2>
              <ul className="space-y-3">
                {sector.challenges.map((c, i) => (
                  <li key={i} className="text-sm text-muted flex items-start gap-2.5 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-700 mt-2 shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 sm:p-8 rounded-sm bg-pearl border border-slate-200 border-t-4 border-t-gold-700">
              <h2 className="font-sans text-lg sm:text-xl font-semibold uppercase tracking-[0.06em] text-ink mb-4">
                Capabilities Required
              </h2>
              <ul className="space-y-3">
                {sector.capabilitiesRequired.map((r, i) => (
                  <li key={i} className="text-sm text-muted flex items-start gap-2.5 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-gold-700 mt-1 shrink-0" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* RELEVANT CAPABILITIES (WARM SURFACE #F8F6F2) */}
      <section className="py-14 sm:py-16 bg-pearl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Applicable Services"
            title={`How Orizon Supports ${sector.name}`}
            lightCanvas
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {sector.relevantPractices.map((practiceName) => (
              <div key={practiceName} className="p-6 rounded-sm bg-white border border-slate-200">
                <span className="text-xs font-sans uppercase tracking-[0.08em] text-muted font-semibold block mb-1">
                  Practice Area
                </span>
                <h3 className="font-sans text-lg font-semibold text-ink">{practiceName}</h3>
                <p className="text-sm text-muted mt-2 leading-relaxed">
                  Targeted consulting advisory and operational structuring tailored for {sector.name} organizations.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RELEVANT PRODUCTS (WHITE #FFFFFF) */}
      {relatedProducts.length > 0 && (
        <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Turnkey Growth Solutions"
              title={`Specialized Systems for ${sector.name}`}
              lightCanvas
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProducts.map((p) => (
                <div key={p.slug} className="p-6 sm:p-8 rounded-sm bg-pearl border border-slate-200 border-l-4 border-l-gold-700 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-sans uppercase tracking-[0.1em] text-ink font-semibold">
                      Growth System
                    </span>
                    <h3 className="font-sans text-xl font-semibold text-ink mt-1">{p.title}</h3>
                    <p className="text-sm text-muted mt-3 leading-relaxed">{p.problemAddressed}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-200">
                    <Link
                      href={`/products/${p.slug}`}
                      className="text-xs font-sans font-semibold uppercase tracking-[0.08em] text-ink hover:text-gold-700 inline-flex items-center gap-1.5"
                    >
                      Explore {p.title} <ArrowRight className="w-3.5 h-3.5 text-gold-700" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SELECTED CASE STUDIES (WARM SURFACE #F8F6F2) */}
      {relatedEngagements.length > 0 && (
        <section className="py-14 sm:py-16 bg-pearl border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Track Record"
              title={`Selected ${sector.name} Engagements`}
              lightCanvas
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedEngagements.map((e) => (
                <div key={e.slug} className="p-6 rounded-sm bg-white border border-slate-200">
                  <span className="text-xs font-sans font-semibold uppercase tracking-[0.08em] text-ink">
                    {e.clientName}
                  </span>
                  <h3 className="font-sans text-lg font-semibold text-ink mt-1">{e.title}</h3>
                  <p className="text-sm text-muted mt-2 leading-relaxed">{e.executiveSummary}</p>
                  <div className="mt-5 pt-4 border-t border-slate-200">
                    <Link
                      href={`/engagements/${e.slug}`}
                      className="text-xs font-sans font-semibold uppercase tracking-[0.08em] text-ink hover:text-gold-700 inline-flex items-center gap-1.5"
                    >
                      Read Engagement Details <ArrowRight className="w-3.5 h-3.5 text-gold-700" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA (MIDNIGHT #0E1624) */}
      <section className="py-14 sm:py-16 bg-navy-950 text-white text-center border-b border-navy-800">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-display font-semibold text-[30px] md:text-[42px] text-white leading-[1.15]">
            Discuss your requirement in {sector.name}.
          </h2>
          <p className="text-base text-slate-200 mt-3 max-w-[70ch] mx-auto leading-[1.7]">
            Schedule an initial consultation to diagnose your organization&apos;s specific challenges.
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-11 px-7 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm transition-colors"
            >
              Consult On {sector.name}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
