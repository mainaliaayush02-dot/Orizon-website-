import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import SectionHeader from '@/components/common/SectionHeader';
import AnimatedOrizonEmblem from '@/components/home/AnimatedOrizonEmblem';
import WhatWeDoShowcase from '@/components/home/WhatWeDoShowcase';
import GrowthSystemsShowcase from '@/components/home/GrowthSystemsShowcase';
import { INDUSTRY_SECTORS } from '@/data/content';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  const diagnosticTransformations = [
    {
      num: '01',
      surface: 'Sales challenge',
      reality: 'Positioning Problem',
      detail: 'Slow deal closure frequently stems from unclear market tiering rather than sales execution.',
    },
    {
      num: '02',
      surface: 'Marketing challenge',
      reality: 'Product Problem',
      detail: 'Weak campaign ROI often points to indistinct value delivery rather than advertising copy.',
    },
    {
      num: '03',
      surface: 'Operational challenge',
      reality: 'Management Problem',
      detail: 'Workflow delays typically result from missing governance and SOPs rather than staff effort.',
    },
    {
      num: '04',
      surface: 'Growth challenge',
      reality: 'Capability Problem',
      detail: 'Expansion stalls when internal operating systems and tools cannot absorb greater scale.',
    },
  ];

  const credibilityStats = [
    { value: '25+', label: 'Strategic Projects', note: 'Advisory & execution delivery' },
    { value: '15', label: 'Industry Sectors', note: 'Cross-sector experience' },
    { value: '07', label: 'Consulting Practices', note: 'Multidisciplinary capabilities' },
    { value: '04', label: 'Institutional Partners', note: 'Specialist delivery network' },
  ];

  return (
    <div className="flex flex-col w-full bg-white text-ink">
      {/* =========================================================================
          SECTION 01: HERO (MIDNIGHT #0E1624)
          ========================================================================= */}
      <section className="bg-navy-950 text-white py-14 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Primary Messaging (8 cols) */}
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-[2px] bg-gold-500" />
                <span className="text-xs font-sans font-semibold uppercase tracking-[0.12em] text-gold-500">
                  Business Consulting &amp; Project Management
                </span>
              </div>

              <h1 className="font-display font-semibold text-[36px] md:text-[56px] text-white tracking-[0.02em] leading-[1.15] max-w-2xl">
                Expanding Organizational Horizon.
              </h1>

              <p className="font-sans text-base sm:text-lg font-medium text-gold-500">
                From Strategy to Execution. From Problems to Possibilities.
              </p>

              <p className="font-sans font-normal text-base text-slate-200 max-w-[70ch] leading-[1.7]">
                Orizon Consulting Group helps organizations diagnose complex business challenges, build internal capability, and turn strategic goals into measurable execution.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center h-11 px-6 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm transition-colors"
                >
                  Discuss Your Requirement
                </Link>
                <Link
                  href="/why-orizon"
                  className="inline-flex items-center justify-center h-11 px-6 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-white border border-gold-700 hover:border-gold-500 hover:bg-navy-900 rounded-sm transition-colors"
                >
                  Explore WHY ORIZON <ArrowRight className="w-3.5 h-3.5 ml-2 text-gold-500" />
                </Link>
              </div>
            </div>

            {/* Right Integrated Mandate Panel (4 cols) */}
            <div className="lg:col-span-4 bg-navy-900 border border-navy-800 border-t-2 border-t-gold-500 rounded-sm p-6 space-y-4">
              <div>
                <p className="text-xs font-sans font-semibold uppercase tracking-[0.1em] text-gold-500">
                  Core Philosophy
                </p>
                <p className="font-sans text-base font-medium text-white mt-1.5 leading-snug">
                  The right solution before the right provider.
                </p>
              </div>
              <div className="space-y-3 pt-4 border-t border-navy-800 text-sm font-sans text-slate-200">
                <div className="flex items-start gap-3">
                  <span className="text-xs font-semibold text-gold-500 tabular-nums mt-0.5">01</span>
                  <p className="leading-relaxed">
                    <strong className="text-white font-semibold">Consulting:</strong> Root-cause diagnosis and strategy design.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-xs font-semibold text-gold-500 tabular-nums mt-0.5">02</span>
                  <p className="leading-relaxed">
                    <strong className="text-white font-semibold">Project Management:</strong> Structured execution across 11 functional domains.
                  </p>
                </div>
              </div>
              <p className="text-xs font-sans uppercase tracking-[0.1em] text-slate-300 pt-2 border-t border-navy-800">
                Kathmandu, Nepal
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 02: INSTITUTIONAL CREDIBILITY & OFFICIAL CREST (WHITE #FFFFFF)
          ========================================================================= */}
      <section className="bg-white text-ink py-14 sm:py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Animated Official Crest on Clean White Clear Space (4 cols) */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-start gap-3">
              <AnimatedOrizonEmblem />
              <p className="text-xs font-sans font-medium text-muted text-center lg:text-left">
                Official Institutional Identity · Kathmandu
              </p>
            </div>

            {/* Institutional Credibility Grid (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              <SectionHeader
                eyebrow="Institutional Standing"
                title="Built on Execution & Capability"
                subtitle="Strategy creates direction. Disciplined project management creates measurable organizational results."
                lightCanvas
              />

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {credibilityStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-4 bg-pearl border border-slate-200 border-l-4 border-l-gold-700 rounded-sm"
                  >
                    <span className="font-sans text-2xl sm:text-3xl font-semibold text-ink tabular-nums block">
                      {stat.value}
                    </span>
                    <p className="text-xs font-sans font-semibold uppercase tracking-[0.06em] text-ink mt-1.5">
                      {stat.label}
                    </p>
                    <p className="text-xs font-sans text-muted mt-1 leading-snug">
                      {stat.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 03: WHAT WE DO (WARM LIGHT SURFACE #F8F6F2)
          ========================================================================= */}
      <section className="py-14 sm:py-16 bg-pearl text-ink border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Capabilities"
            title="What We Do"
            subtitle="Two complementary functions built to take organizations from diagnosing the right problem to delivering structured execution."
            lightCanvas
          />

          <WhatWeDoShowcase />
        </div>
      </section>

      {/* =========================================================================
          SECTION 04: INDUSTRIES & EXPERIENCE (WHITE #FFFFFF)
          ========================================================================= */}
      <section className="py-14 sm:py-16 bg-white text-ink border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-[70ch]">
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className="w-6 h-[2px] bg-gold-700" />
                <span className="text-xs font-sans uppercase tracking-[0.12em] font-semibold text-ink">
                  Industries &amp; Experience
                </span>
              </div>
              <h2 className="font-sans font-medium uppercase text-[18px] md:text-[24px] leading-[1.3] tracking-[0.1em] text-ink">
                Fifteen Sectors Served
              </h2>
              <p className="mt-3 text-base text-muted leading-[1.7] max-w-[70ch]">
                Advisory and execution experience spanning healthcare, hospitality, sports, retail, and enterprise operations.
              </p>
            </div>
            <Link
              href="/industries-experience"
              className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-navy-950 bg-gold-500 hover:bg-gold-400 px-5 py-2.5 rounded-sm transition-colors self-start lg:self-auto shrink-0"
            >
              Experience &amp; Case Studies <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {INDUSTRY_SECTORS.map((sector, idx) => (
              <Link
                key={sector.slug}
                href={`/industries/${sector.slug}`}
                className="p-3.5 sm:p-4 rounded-sm bg-pearl border border-slate-200 hover:border-gold-700 hover:bg-white transition-colors group flex items-center justify-between gap-2"
              >
                <span className="text-xs font-sans font-medium text-ink leading-snug">
                  <span className="text-[11px] font-semibold text-ink/70 mr-2 tabular-nums">
                    {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                  </span>
                  {sector.name}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-700 shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 05: PRODUCTS & GROWTH SYSTEMS (MIDNIGHT #0E1624)
          ========================================================================= */}
      <section className="py-14 sm:py-16 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Turnkey Architectures"
            title="Products & Growth Systems"
            subtitle="Structured, repeatable operational systems built to eliminate recurring bottlenecks in specialized sectors."
          />

          <GrowthSystemsShowcase />
        </div>
      </section>

      {/* =========================================================================
          SECTION 06: WHY ORIZON (WHITE #FFFFFF)
          ========================================================================= */}
      <section className="py-14 sm:py-16 bg-white text-ink border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <SectionHeader
              eyebrow="Diagnostic Principle"
              title="Why Orizon"
              subtitle="The right solution before the right provider. We diagnose root organizational causes before choosing vendors or tactics."
              lightCanvas
            />
            <Link
              href="/why-orizon"
              className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-white bg-navy-950 hover:bg-navy-900 px-5 py-2.5 rounded-sm transition-colors self-start lg:self-auto mb-8 lg:mb-10 shrink-0"
            >
              Read Our 7-Step Methodology <ArrowRight className="w-3.5 h-3.5 text-gold-500" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {diagnosticTransformations.map((row) => (
              <div
                key={row.num}
                className="p-5 sm:p-6 bg-pearl border border-slate-200 border-l-4 border-l-gold-700 rounded-sm space-y-2"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-sans font-semibold text-ink tabular-nums">
                    {row.num}
                  </span>
                  <span className="text-xs font-sans text-muted">
                    {row.surface} →
                  </span>
                  <h3 className="font-sans text-base font-semibold text-ink">
                    {row.reality}
                  </h3>
                </div>
                <p className="text-sm font-sans text-muted leading-[1.6]">
                  {row.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 07: FINAL STRATEGIC CTA (MIDNIGHT #0E1624)
          ========================================================================= */}
      <section className="py-14 sm:py-16 bg-navy-950 text-white text-center border-b border-navy-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-sans uppercase tracking-[0.12em] font-semibold text-gold-500">
            Confidential Consultation
          </span>
          <h2 className="font-display font-semibold text-[32px] md:text-[44px] text-white mt-2.5 leading-[1.15]">
            Tell us what your organization needs to achieve.
          </h2>
          <p className="mt-4 text-base text-slate-200 max-w-[70ch] mx-auto leading-[1.7]">
            We will help diagnose the root requirement and build the capability needed to deliver measurable execution.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center h-11 px-7 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-navy-950 bg-gold-500 hover:bg-gold-400 transition-colors rounded-sm"
            >
              Discuss Your Requirement
            </Link>
            <Link
              href="/why-orizon"
              className="w-full sm:w-auto inline-flex items-center justify-center h-11 px-7 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-white border border-gold-700 hover:border-gold-500 hover:bg-navy-900 transition-colors rounded-sm"
            >
              Explore WHY ORIZON
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
