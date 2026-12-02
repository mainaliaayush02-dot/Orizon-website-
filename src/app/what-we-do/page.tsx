import React from 'react';
import Link from 'next/link';
import SectionHeader from '@/components/common/SectionHeader';
import { CONSULTING_PRACTICES, PM_DOMAINS } from '@/data/content';
import { Compass, Layers, ArrowRight, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'What We Do | Consulting & Project Management | Orizon Consulting Group',
  description: 'Two complementary functions: Strategic Consulting and Project Management. From understanding the problem to executing the solution.',
  alternates: { canonical: '/what-we-do' },
};

export default function WhatWeDoPage() {
  return (
    <div className="flex flex-col w-full bg-navy-950">
      <section className="py-20 lg:py-28 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.16em] font-semibold text-gold-500">
              Our Core Functions
            </span>
            <h1 className="font-display font-medium text-4xl sm:text-6xl text-white tracking-tight mt-2">
              Consulting + Project Management.
            </h1>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed font-light">
              We combine two complementary capabilities designed to take organizations from understanding the real problem to executing the solution with institutional discipline.
            </p>
          </div>
        </div>
      </section>

      {/* DUAL PRACTICE COMPARISON */}
      <section className="py-24 bg-navy-900 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Consulting */}
            <div className="p-8 sm:p-10 rounded-lg bg-navy-950 border border-navy-800 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded bg-navy-900 border border-gold-500/40 flex items-center justify-center text-gold-400 mb-6">
                  <Compass className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-semibold">
                  FUNCTION 01
                </span>
                <h2 className="font-display text-3xl text-white mt-1">Strategic Consulting</h2>
                <p className="text-sm italic text-gold-400/90 mt-2">
                  &ldquo;Strategy that starts with understanding.&rdquo;
                </p>
                <p className="text-sm text-slate-300 mt-4 leading-relaxed">
                  Consulting identifies the problem, determines why it is happening, establishes what should be done, and designs what capability is required.
                </p>

                <div className="mt-8 pt-6 border-t border-navy-800 space-y-3">
                  <h4 className="text-xs uppercase tracking-wider text-gold-400 font-semibold">
                    Seven Capability Practices:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                    {CONSULTING_PRACTICES.map((p) => (
                      <li key={p.slug} className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                        <Link href={`/what-we-do/consulting/${p.slug}`} className="hover:text-gold-400">
                          {p.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-navy-800">
                <Link
                  href="/what-we-do/consulting"
                  className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-gold-400 hover:text-gold-300"
                >
                  Explore Consulting Practice Hub <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </Link>
              </div>
            </div>

            {/* Project Management */}
            <div className="p-8 sm:p-10 rounded-lg bg-navy-950 border border-navy-800 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded bg-navy-900 border border-gold-500/40 flex items-center justify-center text-gold-400 mb-6">
                  <Layers className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-semibold">
                  FUNCTION 02
                </span>
                <h2 className="font-display text-3xl text-white mt-1">Project Management</h2>
                <p className="text-sm italic text-gold-400/90 mt-2">
                  &ldquo;Turning strategy into execution.&rdquo;
                </p>
                <p className="text-sm text-slate-300 mt-4 leading-relaxed">
                  Project management provides the structure, accountability, and execution discipline required to turn approved strategies and objectives into results.
                </p>

                <div className="mt-8 pt-6 border-t border-navy-800 space-y-3">
                  <h4 className="text-xs uppercase tracking-wider text-gold-400 font-semibold">
                    Eleven Functional Domains:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                    {PM_DOMAINS.map((d) => (
                      <li key={d.number} className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                        <span>{d.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-navy-800">
                <Link
                  href="/what-we-do/project-management"
                  className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-gold-400 hover:text-gold-300"
                >
                  Explore Project Management Practice <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

