import React from 'react';
import Link from 'next/link';
import SectionHeader from '@/components/common/SectionHeader';
import { INDUSTRY_SECTORS, CLIENT_ENGAGEMENTS } from '@/data/content';
import { ArrowRight, Briefcase } from 'lucide-react';

export const metadata = {
  title: 'Industries & Experience | Orizon Consulting Group',
  description: 'Combining sector relevance and demonstrated client experience across 15 industries and verified strategic case studies.',
  alternates: { canonical: '/industries-experience' },
};

export default function IndustriesExperiencePage() {
  return (
    <div className="flex flex-col w-full bg-navy-950">
      {/* HERO */}
      <section className="py-20 lg:py-28 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.16em] font-semibold text-gold-500">
              Sector Relevance & Track Record
            </span>
            <h1 className="font-display font-medium text-4xl sm:text-6xl text-white tracking-tight mt-2">
              Industries & Experience.
            </h1>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed font-light">
              We combine deep sector understanding with proven cross-functional consulting and project execution across fifteen primary industries.
            </p>
          </div>
        </div>
      </section>

      {/* 15 INDUSTRIES GRID */}
      <section className="py-24 bg-navy-900 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Sector Coverage"
            title="Fifteen primary industries."
            subtitle="Explore our specialized advisory and execution solutions across distinct industry verticals."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {INDUSTRY_SECTORS.map((sector, idx) => (
              <div
                key={sector.slug}
                className="p-6 rounded-lg bg-navy-950 border border-navy-800 hover:border-gold-500/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs font-semibold text-gold-500">
                      SECTOR {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl text-white">{sector.name}</h3>
                  <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                    {sector.economicContext}
                  </p>

                  <div className="mt-4 pt-4 border-t border-navy-800">
                    <span className="text-[10px] uppercase font-semibold text-slate-500 block mb-1">
                      Key Challenges:
                    </span>
                    <ul className="space-y-1">
                      {sector.challenges.slice(0, 2).map((c, i) => (
                        <li key={i} className="text-xs text-slate-400 flex items-start gap-1">
                          <span className="text-gold-500">•</span> {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-navy-800">
                  <Link
                    href={`/industries/${sector.slug}`}
                    className="text-xs font-semibold text-gold-400 hover:text-gold-300 inline-flex items-center gap-1"
                  >
                    View Sector Profile <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED CLIENT ENGAGEMENTS */}
      <section className="py-24 bg-navy-950 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Demonstrated Work"
            title="Selected engagements & case studies."
            subtitle="Approved client projects across business consulting, marketing, project management, and growth architecture."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {CLIENT_ENGAGEMENTS.map((caseStudy) => (
              <div
                key={caseStudy.slug}
                className="p-6 rounded-lg bg-navy-900 border border-navy-800 hover:border-gold-500/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-gold-500">
                      {caseStudy.clientName}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 uppercase">
                      {caseStudy.sectorSlug}
                    </span>
                  </div>
                  <h4 className="font-display text-xl text-white mt-1">
                    {caseStudy.title}
                  </h4>
                  <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                    {caseStudy.executiveSummary}
                  </p>

                  <div className="mt-4 pt-4 border-t border-navy-800">
                    <span className="text-[10px] uppercase font-semibold text-slate-500 block mb-1">
                      Orizon&apos;s Mandate:
                    </span>
                    <p className="text-xs text-slate-400">{caseStudy.orizonRole}</p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-navy-800">
                  <Link
                    href={`/engagements/${caseStudy.slug}`}
                    className="text-xs font-semibold text-gold-400 hover:text-gold-300 inline-flex items-center gap-1"
                  >
                    View Case Study <ArrowRight className="w-3.5 h-3.5" />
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

