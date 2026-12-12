import React from 'react';
import Link from 'next/link';
import SectionHeader from '@/components/common/SectionHeader';
import { CONSULTING_PRACTICES } from '@/data/content';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'Strategic Consulting Practice | Orizon Consulting Group',
  description:
    'Strategy that starts with understanding. Explore our 7 consulting practice areas and the 5-step consulting lifecycle.',
  alternates: { canonical: '/what-we-do/consulting' },
};

export default function ConsultingHubPage() {
  const consultingSteps = [
    { num: '1', title: 'Discover', desc: 'Understanding client context, operational friction, stakeholder views, and market position.' },
    { num: '2', title: 'Diagnose', desc: 'Uncovering the underlying root causes, separating symptoms from structural failure.' },
    { num: '3', title: 'Design', desc: 'Developing bespoke strategic blueprints, unit economics, workflows, and operating architectures.' },
    { num: '4', title: 'Validate', desc: 'Stress-testing feasibility against resource baselines and achieving executive alignment.' },
    { num: '5', title: 'Convert', desc: 'Translating strategic frameworks into prioritized execution milestones and handover roadmaps.' },
  ];

  return (
    <div className="flex flex-col w-full bg-white text-ink">
      {/* HERO (MIDNIGHT #0E1624) */}
      <section className="py-12 lg:py-16 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-[70ch]">
            <span className="text-xs font-sans uppercase tracking-[0.12em] font-semibold text-gold-500">
              Consulting Practice Hub
            </span>
            <h1 className="font-display font-semibold text-[36px] md:text-[56px] text-white tracking-[0.02em] leading-[1.15] mt-2">
              Strategy that starts with understanding.
            </h1>
            <p className="mt-4 text-base text-slate-200 leading-[1.7] font-normal">
              Our consulting practice is organized around the organization&apos;s actual requirement rather than a predetermined catalogue—diagnosing why issues occur and designing the capability needed to solve them.
            </p>
          </div>
        </div>
      </section>

      {/* THE 5-STEP CONSULTING PROCESS (WHITE #FFFFFF) */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Consulting Lifecycle"
            title="The Five-Step Consulting Process"
            subtitle="How we move from initial diagnostic inquiry to operationalized strategic roadmaps."
            lightCanvas
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {consultingSteps.map((s) => (
              <div
                key={s.num}
                className="p-5 rounded-sm bg-pearl border border-slate-200 border-t-4 border-t-gold-700"
              >
                <span className="font-sans tabular-nums text-xs font-semibold text-ink uppercase tracking-[0.08em]">
                  Stage 0{s.num}
                </span>
                <h3 className="font-sans text-base font-semibold text-ink mt-1.5">{s.title}</h3>
                <p className="text-sm text-muted mt-2 leading-[1.6]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEVEN PRACTICES (WARM LIGHT SURFACE #F8F6F2) */}
      <section className="py-14 sm:py-16 bg-pearl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Specialized Practices"
            title="Seven Consulting Capability Practices"
            lightCanvas
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CONSULTING_PRACTICES.map((p) => (
              <div
                key={p.slug}
                className="p-6 sm:p-7 rounded-sm bg-white border border-slate-200 hover:border-gold-700 transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="font-sans tabular-nums text-xs font-semibold text-ink uppercase tracking-[0.08em]">
                    Practice {p.number}
                  </span>
                  <h3 className="font-sans text-xl font-semibold text-ink mt-1.5">{p.title}</h3>
                  <p className="text-xs font-medium text-muted mt-1">{p.tagline}</p>
                  <p className="text-sm text-muted mt-3 leading-[1.6]">{p.abstract}</p>

                  <div className="mt-5 pt-4 border-t border-slate-200">
                    <p className="text-xs font-sans uppercase tracking-[0.08em] text-ink font-semibold mb-2.5">
                      Core Specializations
                    </p>
                    <ul className="space-y-1.5">
                      {p.specializations.map((spec) => (
                        <li key={spec.title} className="text-xs text-muted flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold-700 mt-0.5 shrink-0" />
                          <span>
                            <strong className="text-ink font-semibold">{spec.title}:</strong>{' '}
                            <span>{spec.description}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200">
                  <Link
                    href={`/what-we-do/consulting/${p.slug}`}
                    className="inline-flex items-center text-xs font-sans font-semibold uppercase tracking-[0.08em] text-ink hover:text-gold-700 transition-colors"
                  >
                    View Practice Details <ArrowRight className="w-3.5 h-3.5 ml-1.5 text-gold-700" />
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
