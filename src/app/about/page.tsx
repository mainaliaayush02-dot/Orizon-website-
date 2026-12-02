import React from 'react';
import Link from 'next/link';
import SectionHeader from '@/components/common/SectionHeader';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'About Us | Orizon Consulting Group',
  description: 'Multidisciplinary business consulting and project management institution in Kathmandu, Nepal. Our belief, purpose, vision, mission, and nine core beliefs.',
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

  return (
    <div className="flex flex-col w-full bg-navy-950">
      {/* HERO */}
      <section className="py-20 lg:py-28 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.16em] font-semibold text-gold-500">
              About Orizon Consulting Group
            </span>
            <h1 className="font-display font-medium text-4xl sm:text-6xl text-white tracking-tight mt-2">
              A new horizon, built on an existing foundation.
            </h1>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed font-light">
              Orizon Consulting Group is a multidisciplinary business consulting and project management firm helping organizations solve complex business challenges, build organizational capability, and turn strategic objectives into measurable execution.
            </p>
          </div>
        </div>
      </section>

      {/* EVOLUTION: FROM VR TO ORIZON */}
      <section className="py-24 bg-navy-900 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Foundation"
            title="From VR Business Consulting to Orizon."
            subtitle="VR Business Consulting represents the proven foundation from which our organization was built: consulting engagements, strategic projects, sector solutions, and execution experience. Orizon Consulting Group represents the next stage."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            <div className="p-6 rounded bg-navy-950 border border-navy-800">
              <span className="text-xs font-mono text-gold-400 font-semibold">01. CAPABILITY</span>
              <h4 className="font-display text-lg text-white mt-1">Expanded Consulting</h4>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Broader multidisciplinary consulting and specialist practice capabilities across all business functions.
              </p>
            </div>
            <div className="p-6 rounded bg-navy-950 border border-navy-800">
              <span className="text-xs font-mono text-gold-400 font-semibold">02. MANAGEMENT</span>
              <h4 className="font-display text-lg text-white mt-1">Dedicated Execution</h4>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Dedicated project management and execution discipline to ensure strategies translate into reality.
              </p>
            </div>
            <div className="p-6 rounded bg-navy-950 border border-navy-800">
              <span className="text-xs font-mono text-gold-400 font-semibold">03. SYSTEMS</span>
              <h4 className="font-display text-lg text-white mt-1">Institutional Workflows</h4>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Standardized diagnostic methodologies, workflows, and internal operating frameworks.
              </p>
            </div>
            <div className="p-6 rounded bg-navy-950 border border-navy-800">
              <span className="text-xs font-mono text-gold-400 font-semibold">04. TECHNOLOGY</span>
              <h4 className="font-display text-lg text-white mt-1">AI & Automation</h4>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Deeper integration of technology, AI, and automated operational capability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PURPOSE, VISION & MISSION */}
      <section className="py-24 bg-navy-950 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Institutional Mandate"
            title="Why Orizon exists."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="p-8 rounded-lg bg-navy-900 border border-navy-800 border-t-4 border-t-gold-500">
              <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold">
                PURPOSE
              </span>
              <h3 className="font-display text-2xl text-white mt-2">
                To expand what organizations are capable of achieving.
              </h3>
              <p className="text-sm text-slate-300 mt-4 leading-relaxed font-light">
                We provide the clarity, strategy, capabilities, systems, technology, and management required to help organizations become capable of achieving more.
              </p>
            </div>

            <div className="p-8 rounded-lg bg-navy-900 border border-navy-800 border-t-4 border-t-gold-500">
              <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold">
                VISION
              </span>
              <h3 className="font-display text-2xl text-white mt-2">
                To become a leading organizational growth and transformation institution.
              </h3>
              <p className="text-sm text-slate-300 mt-4 leading-relaxed font-light">
                Enabling businesses to build the capability, systems, and execution power required to achieve their full commercial and operational potential.
              </p>
            </div>

            <div className="p-8 rounded-lg bg-navy-900 border border-navy-800 border-t-4 border-t-gold-500">
              <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold">
                MISSION
              </span>
              <h3 className="font-display text-2xl text-white mt-2">
                To solve complex organizational challenges through integrated solutions.
              </h3>
              <p className="text-sm text-slate-300 mt-4 leading-relaxed font-light">
                Combining strategic consulting, specialized capabilities, technology, and management to create measurable and lasting organizational progress.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THE NINE CORE BELIEFS */}
      <section className="py-24 bg-navy-900 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Principles"
            title="Nine beliefs that shape how we work."
            subtitle="These foundational principles guide our consulting advisory, client governance, and operational execution."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {coreBeliefs.map((b) => (
              <div key={b.num} className="p-6 rounded bg-navy-950 border border-navy-800">
                <span className="font-mono text-xs font-bold text-gold-400">{b.num}</span>
                <h4 className="font-display text-xl text-white mt-1">{b.title}</h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-navy-950 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h3 className="font-display text-3xl text-white font-medium">
            Build your organization&apos;s next horizon.
          </h3>
          <p className="text-sm text-slate-400 mt-2">
            Schedule an introductory consultation with our leadership team in Kathmandu.
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-12 px-7 text-xs font-semibold uppercase tracking-wider text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm"
            >
              Discuss Your Requirement
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

