import React from 'react';
import Link from 'next/link';
import SectionHeader from '@/components/common/SectionHeader';
import { PM_DOMAINS } from '@/data/content';
import { Layers, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Project Management Practice | Orizon Consulting Group',
  description: 'Turning strategy into execution. Explore our 11 functional project management domains and the 6-step project delivery lifecycle.',
  alternates: { canonical: '/what-we-do/project-management' },
};

export default function ProjectManagementPage() {
  const pmStages = [
    { name: 'INITIATE', desc: 'Charter, scope boundaries, executive governance, and success criteria definition.' },
    { name: 'PLAN', desc: 'Work Breakdown Structure (WBS), milestone scheduling, buffer management, and critical path.' },
    { name: 'RESOURCE', desc: 'Skill-to-task matching, internal personnel allocation, and external vendor contracting.' },
    { name: 'EXECUTE', desc: 'Active day-to-day delivery push, workstream synchronization, and deliverable sprint review.' },
    { name: 'CONTROL', desc: 'Variance auditing, milestone quality gates, SLA tracking, and risk register management.' },
    { name: 'CLOSE', desc: 'Final acceptance sign-off, SOP library transfer, user enablement, and post-project review.' },
  ];

  return (
    <div className="flex flex-col w-full bg-navy-950">
      {/* HERO */}
      <section className="py-20 lg:py-28 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.16em] font-semibold text-gold-500">
              Execution Discipline Practice
            </span>
            <h1 className="font-display font-medium text-4xl sm:text-6xl text-white tracking-tight mt-2">
              Turning strategy into execution.
            </h1>
            <p className="mt-4 text-xl font-display italic text-gold-400 font-normal">
              &ldquo;Strategy creates direction. Project management creates the discipline to deliver results.&rdquo;
            </p>
            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed font-light">
              Orizon manages projects through structured planning, resource coordination, execution management, stakeholder communication, quality control, and rigorous milestone reporting.
            </p>
          </div>
        </div>
      </section>

      {/* THE 6-STEP PM LIFECYCLE */}
      <section className="py-20 bg-navy-900 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Delivery Model"
            title="The six-step project management lifecycle."
            subtitle="Our disciplined execution framework guiding programs from charter to institutionalized handover."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 mt-10">
            {pmStages.map((stage, idx) => (
              <div key={stage.name} className="p-5 rounded bg-navy-950 border border-navy-800">
                <span className="font-mono text-xs font-bold text-gold-500">0{idx + 1}</span>
                <h4 className="font-display text-lg text-white mt-1">{stage.name}</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE 11 FUNCTIONAL PM DOMAINS */}
      <section className="py-24 bg-navy-950 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Functional Breadth"
            title="Eleven functional project management domains."
            subtitle="Granular execution discipline applied across all project layers."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {PM_DOMAINS.map((domain) => (
              <div key={domain.number} className="p-6 rounded-lg bg-navy-900 border border-navy-800">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-gold-500">
                    DOMAIN {domain.number}
                  </span>
                </div>
                <h3 className="font-display text-xl text-white mt-1">{domain.title}</h3>
                <p className="text-xs italic text-gold-400/80 mt-1">{domain.summary}</p>
                <p className="text-xs text-slate-300 mt-3 leading-relaxed">{domain.scope}</p>

                <div className="mt-5 pt-4 border-t border-navy-800">
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold block mb-2">
                    Key Deliverables:
                  </span>
                  <ul className="space-y-1">
                    {domain.deliverables.map((deliv, i) => (
                      <li key={i} className="text-xs text-slate-300 flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-gold-500" />
                        {deliv}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-navy-900 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h3 className="font-display text-3xl text-white">
            Ensure your next strategic program delivers.
          </h3>
          <p className="text-sm text-slate-400 mt-2">
            Speak with our project directors regarding governance, timeline recovery, or complete project execution management.
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-12 px-7 text-xs font-semibold uppercase tracking-wider text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm"
            >
              Discuss a Project Management Engagement
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

