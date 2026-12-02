import React from 'react';
import Link from 'next/link';
import SectionHeader from '@/components/common/SectionHeader';
import DiagnosticFlow from '@/components/diagrams/DiagnosticFlow';
import HowWeWorkStepper from '@/components/diagrams/HowWeWorkStepper';
import { ArrowRight, CheckCircle2, AlertTriangle, Layers, Compass } from 'lucide-react';

export const metadata = {
  title: 'WHY ORIZON | The Right Solution Before The Right Provider',
  description: 'Our differentiating philosophy: organizations rarely have an isolated problem. Why diagnosis must come before service selection.',
  alternates: { canonical: '/why-orizon' },
};

export default function WhyOrizonPage() {
  return (
    <div className="flex flex-col w-full bg-navy-950">
      {/* SECTION 01: INTRODUCTION */}
      <section className="py-20 lg:py-28 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-4 h-[1px] bg-gold-500" />
              <span className="text-xs uppercase tracking-[0.16em] font-semibold text-gold-500">
                Strategic Brand Philosophy
              </span>
            </div>
            <h1 className="font-display font-medium text-4xl sm:text-6xl text-white tracking-tight leading-tight">
              The right solution before the right provider.
            </h1>
            <p className="mt-6 text-xl sm:text-2xl font-display italic text-gold-400 font-normal">
              &ldquo;Organizations rarely have one isolated problem.&rdquo;
            </p>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-light">
              We do not force organizations into predefined services. We identify what needs to be solved, determine what capability is required, and build the appropriate solution around it.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 02: THE LIMITS OF SERVICE-FIRST THINKING */}
      <section className="py-24 bg-navy-900 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Market Reality"
            title="The limits of service-first thinking."
            subtitle="When an organization approaches an agency that sells a single predefined service, the diagnosis is almost always predetermined."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <div className="p-8 rounded-lg bg-navy-950 border border-red-500/30">
              <div className="flex items-center gap-2 text-red-400 mb-4">
                <AlertTriangle className="w-5 h-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  The Service-First Trap
                </span>
              </div>
              <h3 className="font-display text-2xl text-white">Predefined Provider Selection</h3>
              <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                If you consult an advertising agency, you will be told you need advertising. If you speak to a software vendor, you will be told you need new software. If you consult a headhunter, you will be told you need to hire more staff.
              </p>
              <p className="text-xs text-red-300 mt-4 italic">
                Outcome: Capital is deployed against visible symptoms while the root structural dysfunction remains unsolved.
              </p>
            </div>

            <div className="p-8 rounded-lg bg-navy-950 border border-gold-500/40">
              <div className="flex items-center gap-2 text-gold-400 mb-4">
                <CheckCircle2 className="w-5 h-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  The Orizon Diagnostic Model
                </span>
              </div>
              <h3 className="font-display text-2xl text-white">Diagnosis Precedes Procurement</h3>
              <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                Orizon begins with the organization&apos;s true objectives, operational context, and underlying friction. We determine whether the problem requires strategic repositioning, management systems, technology automation, or project governance before choosing providers.
              </p>
              <p className="text-xs text-gold-400 mt-4 italic">
                Outcome: The right capability is assembled around the actual requirement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: LOOK BEYOND THE VISIBLE PROBLEM */}
      <section className="py-24 bg-navy-950 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Diagnostic Insight"
            title="Orizon looks beyond the visible problem."
            subtitle="The problem initially described by client leadership is rarely the root cause. Here are four foundational organizational transformations."
          />

          <div className="space-y-4 max-w-4xl">
            <div className="p-6 rounded-md bg-navy-900 border border-navy-800 border-l-4 border-l-gold-500">
              <span className="text-xs font-mono font-bold text-gold-500">TRANSFORMATION 01</span>
              <h3 className="font-display text-xl sm:text-2xl text-white mt-1">
                A sales problem may actually be a positioning problem.
              </h3>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                Enterprises often assume their sales team lacks closing drive. Deep diagnosis frequently reveals that the company&apos;s positioning is undifferentiated, the target customer is improperly segmented, or the value proposition fails to justify premium pricing.
              </p>
            </div>

            <div className="p-6 rounded-md bg-navy-900 border border-navy-800 border-l-4 border-l-gold-500">
              <span className="text-xs font-mono font-bold text-gold-500">TRANSFORMATION 02</span>
              <h3 className="font-display text-xl sm:text-2xl text-white mt-1">
                A marketing problem may actually be a product problem.
              </h3>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                Organizations lament that digital advertising spend produces low ROI. Investigation often reveals that the product itself lacks clear boundaries, has poor user retention, or fails to deliver on marketing promises.
              </p>
            </div>

            <div className="p-6 rounded-md bg-navy-900 border border-navy-800 border-l-4 border-l-gold-500">
              <span className="text-xs font-mono font-bold text-gold-500">TRANSFORMATION 03</span>
              <h3 className="font-display text-xl sm:text-2xl text-white mt-1">
                An operational problem may actually be a management problem.
              </h3>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                Delays and fulfillment bottlenecks are labeled as worker inefficiency. In reality, managers have not defined standard operating procedures (SOPs), clear decision rights, or balanced resource allocations.
              </p>
            </div>

            <div className="p-6 rounded-md bg-navy-900 border border-navy-800 border-l-4 border-l-gold-500">
              <span className="text-xs font-mono font-bold text-gold-500">TRANSFORMATION 04</span>
              <h3 className="font-display text-xl sm:text-2xl text-white mt-1">
                A growth problem may actually be a capability problem.
              </h3>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                Businesses reach an invisible revenue glass ceiling. The founder works 14-hour days trying to push growth, but the internal operating systems, financial controls, and middle management cannot support further scale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 & 05: DIAGNOSIS & FROM REQUIREMENT TO CAPABILITY */}
      <section className="py-24 bg-navy-900 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Diagnostic Sequence"
            title="From requirement to capability."
            subtitle="Our investigative sequence connects the initial observation to sustainable outcome measurement."
          />
          <DiagnosticFlow />
        </div>
      </section>

      {/* SECTION 06: SOLUTION & ENGAGEMENT MODELS */}
      <section className="py-24 bg-navy-950 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Flexible Partnership"
            title="Four distinct engagement models."
            subtitle="Depending on the diagnosed requirement, Orizon can engage across advisory, capability setup, managed execution, or turnkey project management."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            <div className="p-6 rounded-lg bg-navy-900 border border-navy-800">
              <span className="font-mono text-xs font-bold text-gold-400">MODEL 01</span>
              <h4 className="font-display text-xl text-white mt-1">Strategic Consulting</h4>
              <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                Diagnose the situation, formulate long-term corporate strategy, and provide frameworks, models, and implementation direction.
              </p>
            </div>

            <div className="p-6 rounded-lg bg-navy-900 border border-navy-800">
              <span className="font-mono text-xs font-bold text-gold-400">MODEL 02</span>
              <h4 className="font-display text-xl text-white mt-1">Capability Setup</h4>
              <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                Establish required internal systems, documented SOPs, workflows, and operational capabilities within the client organization.
              </p>
            </div>

            <div className="p-6 rounded-lg bg-navy-900 border border-navy-800">
              <span className="font-mono text-xs font-bold text-gold-400">MODEL 03</span>
              <h4 className="font-display text-xl text-white mt-1">Managed Execution</h4>
              <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                Take hands-on responsibility for managing implementation and coordinating internal and external specialist resources.
              </p>
            </div>

            <div className="p-6 rounded-lg bg-navy-900 border border-navy-800">
              <span className="font-mono text-xs font-bold text-gold-400">MODEL 04</span>
              <h4 className="font-display text-xl text-white mt-1">Complete Project Management</h4>
              <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                Full-lifecycle governance: planning, coordination, execution control, vendor management, and milestone delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07: HOW WE WORK (THE 7-STEP MASTER METHODOLOGY) */}
      <section id="how-we-work" className="py-24 bg-navy-900 border-b border-navy-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Firm-Wide Engagement Methodology"
            title="HOW WE WORK: The Seven-Step Methodology."
            subtitle="Every engagement follows this structured lifecycle to ensure strategy translates seamlessly into verifiable organizational outcomes."
          />
          <HowWeWorkStepper />
        </div>
      </section>

      {/* SECTION 08: CONSULTING + PROJECT MANAGEMENT CONTINUUM */}
      <section className="py-24 bg-navy-950 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="The Strategic Continuum"
                title="Strategy creates clarity. Project management creates discipline."
                subtitle="Together, they create progress."
              />
              <div className="space-y-4 text-sm text-slate-300 leading-relaxed font-light">
                <p>
                  A brilliant strategy that is poorly managed creates frustration and wasted investment. Conversely, disciplined project execution behind an undiagnosed or flawed strategy simply accelerates failure.
                </p>
                <p>
                  By unifying Strategic Consulting and Project Management under a single institutional standard, Orizon ensures that strategic clarity is preserved through every phase of operational delivery.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-lg bg-navy-900 border border-navy-800">
                <Compass className="w-8 h-8 text-gold-400 mb-3" />
                <h4 className="font-display text-lg text-white">Consulting Practice</h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Uncovers the real problem, designs the strategy, and specifies the required capability.
                </p>
              </div>
              <div className="p-6 rounded-lg bg-navy-900 border border-navy-800">
                <Layers className="w-8 h-8 text-gold-400 mb-3" />
                <h4 className="font-display text-lg text-white">Project Management</h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Builds the execution schedule, allocates resources, enforces quality gates, and controls delivery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09 & 10: MEASUREMENT & CLOSING CTA */}
      <section className="py-24 bg-navy-900 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Continuous Evolution"
            title="Measurement & Improvement."
            subtitle="We do not exit an engagement when the strategy document is delivered. We establish ongoing review rhythms, verify impact against baselines, and institutionalize capability so your organization continues to improve independently."
            align="center"
          />

          <div className="mt-12 p-10 rounded-lg bg-navy-950 border border-gold-500/40">
            <h3 className="font-display text-2xl sm:text-3xl text-white">
              Discuss your requirement before selecting a provider.
            </h3>
            <p className="text-sm text-slate-300 mt-3 max-w-xl mx-auto leading-relaxed">
              Allow us to diagnose what your organization actually needs to achieve before committing capital to predefined services.
            </p>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center h-12 px-8 text-xs font-semibold uppercase tracking-wider text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm"
              >
                Initiate Confidential Diagnostic Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

