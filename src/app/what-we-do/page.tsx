import React from 'react';
import Link from 'next/link';
import { CONSULTING_PRACTICES, PM_DOMAINS } from '@/data/content';
import { Compass, Layers, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'What We Do | Consulting & Project Management | Orizon Consulting Group',
  description:
    'Two complementary functions: Strategic Consulting and Project Management. From understanding the problem to executing the solution.',
  alternates: { canonical: '/what-we-do' },
};

export default function WhatWeDoPage() {
  return (
    <div className="flex flex-col w-full bg-white text-ink">
      {/* HERO (MIDNIGHT #0E1624) */}
      <section className="py-12 lg:py-16 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-[70ch]">
            <span className="text-xs font-sans uppercase tracking-[0.12em] font-semibold text-gold-500">
              Our Core Functions
            </span>
            <h1 className="font-display font-semibold text-[36px] md:text-[56px] text-white tracking-[0.02em] leading-[1.15] mt-2">
              Consulting + Project Management.
            </h1>
            <p className="mt-4 text-base text-slate-200 leading-[1.7] font-normal">
              We combine two complementary capabilities designed to take organizations from understanding the real problem to executing the solution with discipline.
            </p>
          </div>
        </div>
      </section>

      {/* DUAL PRACTICE COMPARISON (WHITE #FFFFFF) */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Consulting */}
            <div className="p-6 sm:p-8 rounded-sm bg-pearl border border-slate-200 border-t-4 border-t-gold-700 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-sm bg-white border border-slate-200 flex items-center justify-center text-gold-700">
                    <Compass className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-sans tabular-nums uppercase tracking-[0.1em] text-ink font-semibold">
                    Function 01
                  </span>
                </div>
                <h2 className="font-sans text-xl sm:text-2xl font-semibold text-ink">
                  Strategic Consulting
                </h2>
                <p className="text-sm font-medium text-muted mt-1.5">
                  Strategy that starts with understanding.
                </p>
                <p className="text-base text-muted mt-3 leading-[1.7] max-w-[70ch]">
                  Consulting identifies the problem, determines why it is happening, establishes what should be done, and designs what capability is required.
                </p>

                <div className="mt-6 pt-5 border-t border-slate-200 space-y-3">
                  <h3 className="text-xs font-sans uppercase tracking-[0.1em] text-ink font-semibold">
                    Seven Capability Practices
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-ink">
                    {CONSULTING_PRACTICES.map((p) => (
                      <li key={p.slug} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-700 shrink-0" />
                        <Link
                          href={`/what-we-do/consulting/${p.slug}`}
                          className="hover:text-gold-700 transition-colors"
                        >
                          {p.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-200">
                <Link
                  href="/what-we-do/consulting"
                  className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-navy-950 bg-gold-500 hover:bg-gold-400 px-5 py-2.5 rounded-sm transition-colors"
                >
                  Explore Consulting Hub <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Project Management */}
            <div className="p-6 sm:p-8 rounded-sm bg-pearl border border-slate-200 border-t-4 border-t-gold-700 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-sm bg-white border border-slate-200 flex items-center justify-center text-gold-700">
                    <Layers className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-sans tabular-nums uppercase tracking-[0.1em] text-ink font-semibold">
                    Function 02
                  </span>
                </div>
                <h2 className="font-sans text-xl sm:text-2xl font-semibold text-ink">
                  Project Management
                </h2>
                <p className="text-sm font-medium text-muted mt-1.5">
                  Turning strategy into execution.
                </p>
                <p className="text-base text-muted mt-3 leading-[1.7] max-w-[70ch]">
                  Project management provides the structure, accountability, and execution discipline required to turn approved strategies into measurable results.
                </p>

                <div className="mt-6 pt-5 border-t border-slate-200 space-y-3">
                  <h3 className="text-xs font-sans uppercase tracking-[0.1em] text-ink font-semibold">
                    Eleven Functional Domains
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-muted">
                    {PM_DOMAINS.map((d) => (
                      <li key={d.number} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-700 shrink-0" />
                        <span>{d.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-200">
                <Link
                  href="/what-we-do/project-management"
                  className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-navy-950 bg-gold-500 hover:bg-gold-400 px-5 py-2.5 rounded-sm transition-colors"
                >
                  Explore Project Management <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
