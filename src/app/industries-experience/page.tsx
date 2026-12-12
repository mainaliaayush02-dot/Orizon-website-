import React from 'react';
import Link from 'next/link';
import SectionHeader from '@/components/common/SectionHeader';
import { INDUSTRY_SECTORS, CLIENT_ENGAGEMENTS } from '@/data/content';
import { ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Industries & Experience | Orizon Consulting Group',
  description:
    'Combining sector relevance and demonstrated client experience across 15 industries and verified strategic case studies.',
  alternates: { canonical: '/industries-experience' },
};

export default function IndustriesExperiencePage() {
  return (
    <div className="flex flex-col w-full bg-white text-ink">
      {/* HERO (MIDNIGHT #0E1624) */}
      <section className="py-12 lg:py-16 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-[70ch]">
            <span className="text-xs font-sans uppercase tracking-[0.12em] font-semibold text-gold-500">
              Sector Relevance &amp; Track Record
            </span>
            <h1 className="font-display font-semibold text-[36px] md:text-[56px] text-white tracking-[0.02em] leading-[1.15] mt-2">
              Industries &amp; Experience.
            </h1>
            <p className="mt-4 text-base text-slate-200 leading-[1.7] font-normal">
              Combining deep sector understanding with cross-functional consulting and execution experience across fifteen primary industries.
            </p>
          </div>
        </div>
      </section>

      {/* 15 INDUSTRIES GRID (WHITE #FFFFFF) */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Sector Coverage"
            title="Fifteen Primary Industries"
            subtitle="Explore specialized advisory and execution capabilities across distinct verticals."
            lightCanvas
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRY_SECTORS.map((sector, idx) => (
              <div
                key={sector.slug}
                className="p-6 rounded-sm bg-pearl border border-slate-200 hover:border-gold-700 transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="font-sans tabular-nums text-xs font-semibold text-ink uppercase tracking-[0.08em]">
                    Sector {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                  </span>
                  <h3 className="font-sans text-lg font-semibold text-ink mt-1.5">{sector.name}</h3>
                  <p className="text-sm text-muted mt-2.5 leading-[1.6]">
                    {sector.economicContext}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-200">
                    <span className="text-xs font-sans uppercase font-semibold text-ink block mb-1.5">
                      Key Challenges
                    </span>
                    <ul className="space-y-1">
                      {sector.challenges.slice(0, 2).map((c, i) => (
                        <li key={i} className="text-xs text-muted flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold-700 mt-1.5 shrink-0" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200">
                  <Link
                    href={`/industries/${sector.slug}`}
                    className="text-xs font-sans font-semibold uppercase tracking-[0.08em] text-ink hover:text-gold-700 inline-flex items-center gap-1.5 transition-colors"
                  >
                    View Sector Profile <ArrowRight className="w-3.5 h-3.5 text-gold-700" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED CLIENT ENGAGEMENTS (WARM SURFACE #F8F6F2) */}
      <section className="py-14 sm:py-16 bg-pearl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Demonstrated Work"
            title="Selected Engagements & Case Studies"
            subtitle="Client mandates across business strategy, marketing, project management, and growth architecture."
            lightCanvas
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CLIENT_ENGAGEMENTS.map((caseStudy) => (
              <div
                key={caseStudy.slug}
                className="p-6 rounded-sm bg-white border border-slate-200 hover:border-gold-700 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-sans font-semibold uppercase tracking-[0.08em] text-ink">
                      {caseStudy.clientName}
                    </span>
                    <span className="text-[11px] font-sans tabular-nums text-muted uppercase">
                      {caseStudy.sectorSlug}
                    </span>
                  </div>
                  <h3 className="font-sans text-lg font-semibold text-ink mt-1">
                    {caseStudy.title}
                  </h3>
                  <p className="text-sm text-muted mt-2.5 leading-[1.6]">
                    {caseStudy.executiveSummary}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-200">
                    <span className="text-xs font-sans uppercase font-semibold text-ink block mb-1">
                      Orizon&apos;s Mandate
                    </span>
                    <p className="text-xs text-muted">{caseStudy.orizonRole}</p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200">
                  <Link
                    href={`/engagements/${caseStudy.slug}`}
                    className="text-xs font-sans font-semibold uppercase tracking-[0.08em] text-ink hover:text-gold-700 inline-flex items-center gap-1.5 transition-colors"
                  >
                    View Case Study <ArrowRight className="w-3.5 h-3.5 text-gold-700" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
