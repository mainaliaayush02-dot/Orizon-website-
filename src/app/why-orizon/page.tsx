import React from 'react';
import Link from 'next/link';
import SectionHeader from '@/components/common/SectionHeader';
import DiagnosticFlow from '@/components/diagrams/DiagnosticFlow';
import HowWeWorkStepper from '@/components/diagrams/HowWeWorkStepper';
import { CheckCircle2, AlertTriangle, Layers, Compass } from 'lucide-react';

export const metadata = {
  title: 'WHY ORIZON | The Right Solution Before The Right Provider',
  description:
    'Our differentiating philosophy: organizations rarely have an isolated problem. Why diagnosis must come before service selection.',
  alternates: { canonical: '/why-orizon' },
};

export default function WhyOrizonPage() {
  const transformations = [
    {
      num: '01',
      title: 'A sales problem may actually be a positioning problem.',
      desc: 'Slow sales closure often stems from undifferentiated positioning, poor customer tiering, or a weak value proposition rather than selling ability.',
    },
    {
      num: '02',
      title: 'A marketing problem may actually be a product problem.',
      desc: 'Low advertising ROI frequently occurs when the underlying product or service lacks clear differentiation, retention value, or competitive utility.',
    },
    {
      num: '03',
      title: 'An operational problem may actually be a management problem.',
      desc: 'Fulfillment bottlenecks usually trace back to missing standard operating procedures (SOPs), unclear accountability, or weak governance.',
    },
    {
      num: '04',
      title: 'A growth problem may actually be a capability problem.',
      desc: 'Organizations plateau when internal workflows, financial controls, and management depth cannot support additional volume.',
    },
  ];

  const models = [
    {
      num: 'Model 01',
      title: 'Strategic Consulting',
      desc: 'Diagnose the situation, formulate strategy, and define clear frameworks and direction.',
    },
    {
      num: 'Model 02',
      title: 'Capability Setup',
      desc: 'Establish internal systems, documented SOPs, workflows, and team capabilities.',
    },
    {
      num: 'Model 03',
      title: 'Managed Execution',
      desc: 'Hands-on responsibility for implementation and coordinating internal and specialist teams.',
    },
    {
      num: 'Model 04',
      title: 'Complete Project Management',
      desc: 'Full-lifecycle governance across planning, vendor coordination, control, and delivery.',
    },
  ];

  return (
    <div className="flex flex-col w-full bg-white text-ink">
      {/* SECTION 01: HERO (MIDNIGHT #0E1624) */}
      <section className="py-12 lg:py-16 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-[70ch]">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-6 h-[2px] bg-gold-500" />
              <span className="text-xs font-sans uppercase tracking-[0.12em] font-semibold text-gold-500">
                Strategic Philosophy
              </span>
            </div>
            <h1 className="font-display font-semibold text-[36px] md:text-[56px] text-white tracking-[0.02em] leading-[1.15]">
              The right solution before the right provider.
            </h1>
            <p className="mt-4 text-base sm:text-lg font-sans font-medium text-gold-500">
              Organizations rarely have one isolated problem.
            </p>
            <p className="mt-3 text-base text-slate-200 leading-[1.7] font-normal">
              We do not force organizations into predefined services. We identify what needs to be solved, determine what capability is required, and structure the right solution around it.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 02: THE LIMITS OF SERVICE-FIRST THINKING (WHITE #FFFFFF) */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Market Reality"
            title="The Limits of Service-First Thinking"
            subtitle="When an organization approaches a single-service agency, the diagnosis is often shaped around what that vendor already sells."
            lightCanvas
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 sm:p-7 rounded-sm bg-pearl border border-slate-200 border-l-4 border-l-red-700">
              <div className="flex items-center gap-2 text-red-800 mb-3">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span className="text-xs font-sans font-semibold uppercase tracking-[0.1em]">
                  The Service-First Trap
                </span>
              </div>
              <h3 className="font-sans text-xl font-semibold text-ink">Predefined Provider Selection</h3>
              <p className="text-sm sm:text-base text-muted mt-2.5 leading-[1.7]">
                Consult an ad agency and you are prescribed advertising. Consult a software vendor and you are sold new software. Consult a recruiter and you are told to hire more staff.
              </p>
              <p className="text-xs font-sans font-medium text-red-800 mt-3">
                Result: Capital goes to visible symptoms while root structural issues remain unresolved.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-sm bg-pearl border border-slate-200 border-l-4 border-l-gold-700">
              <div className="flex items-center gap-2 text-ink mb-3">
                <CheckCircle2 className="w-4 h-4 text-gold-700 shrink-0" />
                <span className="text-xs font-sans font-semibold uppercase tracking-[0.1em]">
                  The Orizon Diagnostic Model
                </span>
              </div>
              <h3 className="font-sans text-xl font-semibold text-ink">Diagnosis Precedes Procurement</h3>
              <p className="text-sm sm:text-base text-muted mt-2.5 leading-[1.7]">
                Orizon begins with business objectives, operational friction, and financial reality—determining whether the requirement is positioning, systems, software, or governance before choosing providers.
              </p>
              <p className="text-xs font-sans font-semibold text-ink mt-3">
                Result: The right capability is assembled around the actual requirement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: LOOK BEYOND THE VISIBLE PROBLEM (WARM LIGHT SURFACE #F8F6F2) */}
      <section className="py-14 sm:py-16 bg-pearl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Diagnostic Insight"
            title="Looking Beyond the Visible Problem"
            subtitle="The symptom initially reported is rarely the true root cause."
            lightCanvas
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {transformations.map((item) => (
              <div key={item.num} className="p-6 rounded-sm bg-white border border-slate-200 border-l-4 border-l-gold-700">
                <span className="text-xs font-sans tabular-nums font-semibold text-ink uppercase tracking-[0.08em]">
                  Transformation {item.num}
                </span>
                <h3 className="font-sans text-lg font-semibold text-ink mt-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-muted mt-2 leading-[1.6]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04 & 05: DIAGNOSTIC SEQUENCE (WHITE #FFFFFF) */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Diagnostic Sequence"
            title="From Requirement to Capability"
            subtitle="Our structured investigative path from initial symptom observation to outcome control."
            lightCanvas
          />
          <DiagnosticFlow />
        </div>
      </section>

      {/* SECTION 06: ENGAGEMENT MODELS (MIDNIGHT #0E1624) */}
      <section className="py-14 sm:py-16 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Flexible Partnership"
            title="Four Engagement Models"
            subtitle="Depending on your diagnosed requirement, Orizon engages across advisory, setup, execution, or full project management."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {models.map((m) => (
              <div key={m.num} className="p-6 rounded-sm bg-navy-900 border border-navy-800 border-t-2 border-t-gold-500">
                <span className="font-sans tabular-nums text-xs font-semibold text-gold-500 uppercase tracking-[0.08em]">
                  {m.num}
                </span>
                <h3 className="font-sans text-lg font-semibold text-white mt-1.5">{m.title}</h3>
                <p className="text-sm text-slate-200 mt-2.5 leading-[1.6]">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07: HOW WE WORK (THE 7-STEP MASTER METHODOLOGY) (WARM SURFACE #F8F6F2) */}
      <section id="how-we-work" className="py-14 sm:py-16 bg-pearl border-b border-slate-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Firm-Wide Methodology"
            title="How We Work: Seven-Step Model"
            subtitle="Every engagement follows a structured seven-step lifecycle turning strategy into verified operational outcomes."
            lightCanvas
          />
          <HowWeWorkStepper />
        </div>
      </section>

      {/* SECTION 08: CONSULTING + PROJECT MANAGEMENT CONTINUUM (WHITE #FFFFFF) */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="The Strategic Continuum"
                title="Strategy & Discipline Combined"
                subtitle="Strategy creates clarity. Project management creates execution discipline. Together, they deliver lasting progress."
                lightCanvas
              />
              <p className="text-base text-muted leading-[1.7] max-w-[70ch]">
                By uniting Strategic Consulting and Project Management under one roof, Orizon ensures strategic clarity is preserved through every operational milestone.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-6 rounded-sm bg-pearl border border-slate-200">
                <Compass className="w-6 h-6 text-gold-700 mb-3" />
                <h3 className="font-sans text-lg font-semibold text-ink">Consulting Practice</h3>
                <p className="text-sm text-muted mt-2 leading-[1.6]">
                  Uncovers the root problem, designs the strategy, and specifies required capabilities.
                </p>
              </div>
              <div className="p-6 rounded-sm bg-pearl border border-slate-200">
                <Layers className="w-6 h-6 text-gold-700 mb-3" />
                <h3 className="font-sans text-lg font-semibold text-ink">Project Management</h3>
                <p className="text-sm text-muted mt-2 leading-[1.6]">
                  Builds schedules, allocates resources, enforces quality gates, and controls delivery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09 & 10: MEASUREMENT & CLOSING CTA (MIDNIGHT #0E1624) */}
      <section className="py-14 sm:py-16 bg-navy-950 text-white text-center border-b border-navy-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-sans uppercase tracking-[0.12em] font-semibold text-gold-500">
            Continuous Measurement
          </span>
          <h2 className="font-display font-semibold text-[30px] md:text-[42px] text-white mt-2.5 leading-[1.15]">
            Discuss your requirement before selecting a provider.
          </h2>
          <p className="text-base text-slate-200 mt-4 max-w-[70ch] mx-auto leading-[1.7]">
            Let us diagnose what your organization needs to achieve before committing capital to predefined services.
          </p>
          <div className="mt-7">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-11 px-7 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm transition-colors"
            >
              Initiate Confidential Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
