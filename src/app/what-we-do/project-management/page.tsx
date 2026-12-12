import React from 'react';
import Link from 'next/link';
import SectionHeader from '@/components/common/SectionHeader';
import { PM_DOMAINS } from '@/data/content';

export const metadata = {
  title: 'Project Management Practice | Orizon Consulting Group',
  description:
    'Turning strategy into execution. Explore our 11 functional project management domains and the 6-step project delivery lifecycle.',
  alternates: { canonical: '/what-we-do/project-management' },
};

export default function ProjectManagementPage() {
  const pmStages = [
    { name: 'Initiate', desc: 'Charter, scope boundaries, governance, and success criteria definition.' },
    { name: 'Plan', desc: 'Work Breakdown Structure (WBS), milestone scheduling, and critical path.' },
    { name: 'Resource', desc: 'Skill-to-task matching, internal allocation, and external vendor contracting.' },
    { name: 'Execute', desc: 'Day-to-day delivery cadence, workstream synchronization, and sprint reviews.' },
    { name: 'Control', desc: 'Variance tracking, quality gates, SLA monitoring, and risk management.' },
    { name: 'Close', desc: 'Final acceptance sign-off, SOP handover, enablement, and post-project review.' },
  ];

  return (
    <div className="flex flex-col w-full bg-white text-ink">
      {/* HERO (MIDNIGHT #0E1624) */}
      <section className="py-12 lg:py-16 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-[70ch]">
            <span className="text-xs font-sans uppercase tracking-[0.12em] font-semibold text-gold-500">
              Execution Discipline Practice
            </span>
            <h1 className="font-display font-semibold text-[36px] md:text-[56px] text-white tracking-[0.02em] leading-[1.15] mt-2">
              Turning strategy into execution.
            </h1>
            <p className="mt-3 text-base sm:text-lg font-sans font-medium text-gold-500">
              Strategy creates direction. Project management creates the discipline to deliver results.
            </p>
            <p className="mt-3 text-base text-slate-200 leading-[1.7] font-normal">
              Orizon manages initiatives through structured planning, resource coordination, quality control, stakeholder alignment, and disciplined milestone tracking.
            </p>
          </div>
        </div>
      </section>

      {/* THE 6-STEP PM LIFECYCLE (WHITE #FFFFFF) */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Delivery Model"
            title="The Six-Step Project Management Lifecycle"
            subtitle="Structured execution governance guiding initiatives from charter to institutionalized handover."
            lightCanvas
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5">
            {pmStages.map((stage, idx) => (
              <div
                key={stage.name}
                className="p-5 rounded-sm bg-pearl border border-slate-200 border-t-4 border-t-gold-700"
              >
                <span className="font-sans tabular-nums text-xs font-semibold text-ink">
                  0{idx + 1}
                </span>
                <h3 className="font-sans text-base font-semibold text-ink uppercase tracking-wide mt-1">
                  {stage.name}
                </h3>
                <p className="text-xs sm:text-sm text-muted mt-2 leading-[1.6]">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE 11 FUNCTIONAL PM DOMAINS (WARM SURFACE #F8F6F2) */}
      <section className="py-14 sm:py-16 bg-pearl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Functional Breadth"
            title="Eleven Functional Project Management Domains"
            subtitle="Execution discipline applied across all operational layers."
            lightCanvas
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PM_DOMAINS.map((domain) => (
              <div
                key={domain.number}
                className="p-6 rounded-sm bg-white border border-slate-200"
              >
                <span className="font-sans tabular-nums text-xs font-semibold text-ink uppercase tracking-[0.08em]">
                  Domain {domain.number}
                </span>
                <h3 className="font-sans text-lg font-semibold text-ink mt-1.5">{domain.title}</h3>
                <p className="text-xs font-medium text-muted mt-1">{domain.summary}</p>
                <p className="text-sm text-muted mt-3 leading-[1.6]">{domain.scope}</p>

                <div className="mt-5 pt-4 border-t border-slate-200">
                  <span className="text-xs font-sans uppercase tracking-[0.08em] text-ink font-semibold block mb-2">
                    Key Deliverables
                  </span>
                  <ul className="space-y-1.5">
                    {domain.deliverables.map((deliv, i) => (
                      <li key={i} className="text-xs text-muted flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-700 shrink-0" />
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA (MIDNIGHT #0E1624) */}
      <section className="py-14 sm:py-16 bg-navy-950 text-white text-center border-b border-navy-800">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-display font-semibold text-[30px] md:text-[42px] text-white leading-[1.15]">
            Ensure your next strategic program delivers.
          </h2>
          <p className="text-base text-slate-200 mt-3 max-w-[70ch] mx-auto leading-[1.7]">
            Speak with our project directors regarding governance, timeline recovery, or complete project execution management.
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-11 px-7 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm transition-colors"
            >
              Discuss a Project Management Engagement
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
