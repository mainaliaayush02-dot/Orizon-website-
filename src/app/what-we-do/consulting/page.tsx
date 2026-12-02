import React from 'react';
import Link from 'next/link';
import SectionHeader from '@/components/common/SectionHeader';
import { CONSULTING_PRACTICES } from '@/data/content';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'Strategic Consulting Practice | Orizon Consulting Group',
  description: 'Strategy that starts with understanding. Explore our 7 consulting practice areas and the 5-step consulting lifecycle.',
  alternates: { canonical: '/what-we-do/consulting' },
};

export default function ConsultingHubPage() {
  const consultingSteps = [
    { num: '1', title: 'Discover', desc: 'Understanding client context, operational friction, stakeholder views, and market position.' },
    { num: '2', title: 'Diagnose', desc: 'Uncovering the underlying root causes, separating symptoms from structural failure.' },
    { num: '3', title: 'Design', desc: 'Developing bespoke strategic blueprints, unit economics, workflows, and operating architectures.' },
    { num: '4', title: 'Validate', desc: 'Stress-testing feasibility against resource baselines and achieving executive steering alignment.' },
    { num: '5', title: 'Convert', desc: 'Translating strategic frameworks into prioritized execution milestones and handover roadmaps.' },
  ];

  return (
    <div className="flex flex-col w-full bg-navy-950">
      {/* HERO */}
      <section className="py-20 lg:py-28 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.16em] font-semibold text-gold-500">
              Consulting Practice Hub
            </span>
            <h1 className="font-display font-medium text-4xl sm:text-6xl text-white tracking-tight mt-2">
              Strategy that starts with understanding.
            </h1>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed font-light">
              Our consulting approach is designed around the organization&apos;s actual requirement rather than a fixed service catalogue. Consulting identifies the real problem, determines why it is happening, establishes what should be done, and designs what capability is required.
            </p>
          </div>
        </div>
      </section>

      {/* THE 5-STEP CONSULTING PROCESS */}
      <section className="py-20 bg-navy-900 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Consulting Lifecycle"
            title="The five-step consulting process."
            subtitle="How we move from initial diagnostic inquiry to operationalized strategic roadmaps."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-10">
            {consultingSteps.map((s) => (
              <div key={s.num} className="p-5 rounded bg-navy-950 border border-navy-800">
                <span className="font-mono text-xs font-bold text-gold-500">STAGE 0{s.num}</span>
                <h4 className="font-display text-xl text-white mt-1">{s.title}</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEVEN PRACTICES */}
      <section className="py-24 bg-navy-950 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Specialized Practices"
            title="Seven consulting capability practices."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {CONSULTING_PRACTICES.map((p) => (
              <div
                key={p.slug}
                className="p-8 rounded-lg bg-navy-900 border border-navy-800 hover:border-gold-500/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-gold-500">
                    PRACTICE {p.number}
                  </span>
                  <h3 className="font-display text-2xl text-white mt-1">{p.title}</h3>
                  <p className="text-xs italic text-gold-400/80 mt-1">{p.tagline}</p>
                  <p className="text-xs text-slate-300 mt-3 leading-relaxed">{p.abstract}</p>

                  <div className="mt-6 pt-4 border-t border-navy-800">
                    <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-2">
                      Core Specializations:
                    </p>
                    <ul className="space-y-1.5">
                      {p.specializations.map((spec) => (
                        <li key={spec.title} className="text-xs text-slate-300 flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold-500 mt-0.5 shrink-0" />
                          <span>
                            <strong className="text-white font-medium">{spec.title}:</strong>{' '}
                            <span className="text-slate-400">{spec.description}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-navy-800">
                  <Link
                    href={`/what-we-do/consulting/${p.slug}`}
                    className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-gold-400 hover:text-gold-300"
                  >
                    View Practice Deep-Dive <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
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

