import React from 'react';
import Link from 'next/link';
import SectionHeader from '@/components/common/SectionHeader';

export const metadata = {
  title: 'About Us | Orizon Consulting Group',
  description:
    'Multidisciplinary business consulting and project management institution in Kathmandu, Nepal. Our belief, purpose, vision, mission, and nine core beliefs.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  const coreBeliefs = [
    { num: '01', title: 'Clarity Before Action', desc: 'The right solution begins with understanding the real problem.' },
    { num: '02', title: 'Capability Creates Scale', desc: 'Sustainable growth requires organizational capability, not permanent dependence on individual effort.' },
    { num: '03', title: 'Strategy Must Become Execution', desc: 'A strategy creates value only when it can be translated into disciplined action.' },
    { num: '04', title: 'Organizations Are Integrated Systems', desc: 'Business functions are interconnected and must be understood and treated as a whole.' },
    { num: '05', title: 'The Right Solution Comes Before the Right Provider', desc: 'Determine what you need before selecting who delivers it.' },
    { num: '06', title: 'Technology Should Expand Capability', desc: 'Technology and AI should strengthen thinking, decision-making, control and execution.' },
    { num: '07', title: 'Ownership Drives Execution', desc: 'Meaningful outcomes require clear responsibility, accountability, resources and control.' },
    { num: '08', title: 'Progress Must Be Measurable', desc: 'Organizations improve when objectives and outcomes can be meaningfully measured.' },
    { num: '09', title: 'Improvement Never Stops', desc: 'Capability must continuously evolve with the business and its operating environment.' },
  ];

  const pillars = [
    { num: '01', tag: 'Capability', title: 'Expanded Consulting', desc: 'Multidisciplinary advisory and specialist capabilities across all core business functions.' },
    { num: '02', tag: 'Management', title: 'Dedicated Execution', desc: 'Project management and operational governance ensuring strategy converts into reality.' },
    { num: '03', tag: 'Systems', title: 'Institutional Workflows', desc: 'Standardized diagnostic models, workflows, and internal operating architectures.' },
    { num: '04', tag: 'Technology', title: 'AI & Automation', desc: 'Practical integration of software tools, AI, and structured reporting systems.' },
  ];

  return (
    <div className="flex flex-col w-full bg-white text-ink">
      {/* HERO (MIDNIGHT #0E1624) */}
      <section className="py-12 lg:py-16 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-[70ch]">
            <span className="text-xs font-sans uppercase tracking-[0.12em] font-semibold text-gold-500">
              About Orizon Consulting Group
            </span>
            <h1 className="font-display font-semibold text-[36px] md:text-[56px] text-white tracking-[0.02em] leading-[1.15] mt-2">
              A new horizon, built on an existing foundation.
            </h1>
            <p className="mt-4 text-base text-slate-200 leading-[1.7] font-normal">
              Orizon Consulting Group is a multidisciplinary business consulting and project management firm helping organizations solve complex challenges, build capability, and turn strategy into measurable execution.
            </p>
          </div>
        </div>
      </section>

      {/* EVOLUTION: FROM VR TO ORIZON (WHITE #FFFFFF) */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Foundation"
            title="From VR Business Consulting to Orizon"
            subtitle="VR Business Consulting built the track record across advisory engagements, sector solutions, and project delivery. Orizon expands that mandate."
            lightCanvas
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((p) => (
              <div
                key={p.num}
                className="p-5 sm:p-6 rounded-sm bg-pearl border border-slate-200 border-l-4 border-l-gold-700"
              >
                <span className="text-xs font-sans tabular-nums text-ink font-semibold uppercase tracking-[0.08em]">
                  {p.num} · {p.tag}
                </span>
                <h3 className="font-sans text-lg font-semibold text-ink mt-1.5">{p.title}</h3>
                <p className="text-sm text-muted mt-2 leading-[1.6]">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PURPOSE, VISION & MISSION (WARM LIGHT SURFACE #F8F6F2) */}
      <section className="py-14 sm:py-16 bg-pearl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Institutional Mandate"
            title="Why Orizon Exists"
            lightCanvas
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 sm:p-7 rounded-sm bg-white border border-slate-200 border-t-4 border-t-gold-700">
              <span className="text-xs font-sans uppercase tracking-[0.1em] text-ink font-semibold">
                Purpose
              </span>
              <h3 className="font-sans text-lg font-semibold text-ink mt-2 leading-snug">
                To expand what organizations are capable of achieving.
              </h3>
              <p className="text-sm text-muted mt-3 leading-[1.7]">
                Providing the clarity, strategy, capabilities, systems, technology, and management required for organizations to achieve more.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-sm bg-white border border-slate-200 border-t-4 border-t-gold-700">
              <span className="text-xs font-sans uppercase tracking-[0.1em] text-ink font-semibold">
                Vision
              </span>
              <h3 className="font-sans text-lg font-semibold text-ink mt-2 leading-snug">
                To become a leading organizational growth and transformation institution.
              </h3>
              <p className="text-sm text-muted mt-3 leading-[1.7]">
                Enabling businesses to build the internal systems and execution power needed to reach their commercial and operational potential.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-sm bg-white border border-slate-200 border-t-4 border-t-gold-700">
              <span className="text-xs font-sans uppercase tracking-[0.1em] text-ink font-semibold">
                Mission
              </span>
              <h3 className="font-sans text-lg font-semibold text-ink mt-2 leading-snug">
                To solve complex organizational challenges through integrated solutions.
              </h3>
              <p className="text-sm text-muted mt-3 leading-[1.7]">
                Combining strategic consulting, specialized capabilities, technology, and project management for measurable progress.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THE NINE CORE BELIEFS (WHITE #FFFFFF) */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Principles"
            title="Nine Beliefs That Shape How We Work"
            subtitle="Foundational principles guiding our advisory diagnosis, client governance, and operational execution."
            lightCanvas
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {coreBeliefs.map((b) => (
              <div key={b.num} className="p-5 rounded-sm bg-pearl border border-slate-200">
                <span className="font-sans tabular-nums text-xs font-semibold text-ink">{b.num}</span>
                <h3 className="font-sans text-base font-semibold text-ink mt-1">{b.title}</h3>
                <p className="text-sm text-muted mt-1.5 leading-[1.6]">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA (MIDNIGHT #0E1624) */}
      <section className="py-14 sm:py-16 bg-navy-950 text-white text-center border-b border-navy-800">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-display font-semibold text-[30px] md:text-[42px] text-white leading-[1.15]">
            Build your organization&apos;s next horizon.
          </h2>
          <p className="text-base text-slate-200 mt-3 max-w-[70ch] mx-auto leading-[1.7]">
            Schedule an introductory consultation with our team in Kathmandu.
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-11 px-7 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm transition-colors"
            >
              Discuss Your Requirement
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
