import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import SectionHeader from '@/components/common/SectionHeader';
import {
  CONSULTING_PRACTICES,
  PRODUCT_SYSTEMS,
  INDUSTRY_SECTORS,
} from '@/data/content';
import {
  ArrowRight,
  Compass,
  Layers,
  CheckCircle,
  ChevronRight,
} from 'lucide-react';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <div className="flex flex-col w-full bg-navy-950">
      {/* =========================================================================
          SECTION 01: HERO SECTION
          ========================================================================= */}
      <section className="relative min-h-[calc(100vh-80px)] flex items-center bg-navy-950 border-b border-navy-800/80 py-16 sm:py-20 lg:py-24 overflow-hidden">
        {/* Subtle atmospheric gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-navy-900/40 via-navy-950 to-navy-950 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Content (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              {/* Architectural Micro-Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-navy-900/90 border border-gold-500/35 max-w-full">
                <span className="w-1.5 h-1.5 rounded-sm bg-gold-500 shrink-0" />
                <span className="text-[9.5px] sm:text-[11px] font-sans font-semibold uppercase tracking-[0.12em] sm:tracking-[0.2em] text-gold-300">
                  Business Consulting &amp; Project Management
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="font-display font-medium text-3xl sm:text-5xl lg:text-[62px] xl:text-[68px] text-white tracking-[-0.015em] leading-[1.15] max-w-3xl">
                Expanding <br />
                Organizational <br className="sm:hidden" />
                Horizon.
              </h1>

              {/* Supporting Statement */}
              <p className="font-display italic text-base sm:text-xl lg:text-2xl text-gold-400 font-normal tracking-wide">
                From Strategy to Execution. <br className="inline sm:hidden" />From Problems to Possibilities.
              </p>

              {/* Institutional Description */}
              <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed font-sans font-normal">
                Orizon Consulting Group is a multidisciplinary advisory and management institution helping organizations solve complex challenges, build capability, and turn strategic ambition into measurable execution.
              </p>

              {/* CTA Row */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center h-11 px-6 text-xs font-sans font-semibold uppercase tracking-wider text-navy-950 bg-gold-500 hover:bg-gold-400 border border-gold-400/50 rounded-sm shadow-sm hover:shadow-gold-500/20 active:scale-[0.98] transition-all duration-200"
                >
                  Discuss Your Requirement
                </Link>
                <Link
                  href="/why-orizon"
                  className="inline-flex items-center justify-center h-11 px-6 text-xs font-sans font-semibold uppercase tracking-wider text-slate-200 hover:text-white border border-navy-700 hover:border-gold-500/70 hover:bg-navy-900/60 rounded-sm transition-all duration-200"
                >
                  Explore WHY ORIZON <ArrowRight className="w-3.5 h-3.5 ml-2 text-gold-400" />
                </Link>
              </div>
            </div>

            {/* Right Brand Crest Emblem (4 cols) */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full border border-gold-500/40 p-3 sm:p-4 shadow-2xl shadow-gold-500/10 bg-navy-900/70 backdrop-blur-sm flex items-center justify-center">
                <div className="relative w-full h-full rounded-full overflow-hidden border border-gold-500/30">
                  <Image
                    src="/images/logo.jpeg"
                    alt="Orizon Official Crest"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 02: INSTITUTIONAL CREDIBILITY
          ========================================================================= */}
      <section className="bg-navy-900/90 border-b border-navy-800 py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            <div className="p-4 sm:p-5 rounded-sm bg-navy-950/60 border border-navy-800">
              <span className="font-display text-2xl sm:text-4xl font-medium text-gold-400 block">
                25+
              </span>
              <p className="text-[11px] sm:text-xs font-sans font-semibold uppercase tracking-[0.14em] text-slate-200 mt-1">
                Strategic Projects
              </p>
              <p className="text-[10.5px] sm:text-[11px] text-slate-400 mt-0.5 font-light">
                Delivered across advisory &amp; management
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-sm bg-navy-950/60 border border-navy-800">
              <span className="font-display text-2xl sm:text-4xl font-medium text-gold-400 block">
                15
              </span>
              <p className="text-[11px] sm:text-xs font-sans font-semibold uppercase tracking-[0.14em] text-slate-200 mt-1">
                Industry Sectors
              </p>
              <p className="text-[10.5px] sm:text-[11px] text-slate-400 mt-0.5 font-light">
                Regional market &amp; domain exposure
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-sm bg-navy-950/60 border border-navy-800">
              <span className="font-display text-2xl sm:text-4xl font-medium text-gold-400 block">
                07
              </span>
              <p className="text-[11px] sm:text-xs font-sans font-semibold uppercase tracking-[0.14em] text-slate-200 mt-1">
                Consulting Practices
              </p>
              <p className="text-[10.5px] sm:text-[11px] text-slate-400 mt-0.5 font-light">
                Multidisciplinary advisory capabilities
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-sm bg-navy-950/60 border border-navy-800">
              <span className="font-display text-2xl sm:text-4xl font-medium text-gold-400 block">
                04
              </span>
              <p className="text-[11px] sm:text-xs font-sans font-semibold uppercase tracking-[0.14em] text-slate-200 mt-1">
                Institutional Partners
              </p>
              <p className="text-[10.5px] sm:text-[11px] text-slate-400 mt-0.5 font-light">
                Specialist technical &amp; legal network
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 03: WHAT WE DO (CONSULTING + PROJECT MANAGEMENT)
          ========================================================================= */}
      <section className="py-20 lg:py-24 bg-navy-950 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Two Complementary Functions"
            title="Strategy that starts with understanding. Execution that delivers results."
            subtitle="We integrate strategic consulting to diagnose root causes and design capabilities with project management discipline to deliver structured, measurable execution."
          />

          {/* Dual Engine Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
            {/* Engine 1: Consulting */}
            <div className="p-8 rounded-lg bg-navy-900 border border-navy-800 hover:border-gold-500/40 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-sm bg-navy-950 border border-gold-500/40 flex items-center justify-center text-gold-400 mb-6">
                  <Compass className="w-6 h-6" />
                </div>
                <span className="text-xs uppercase tracking-widest font-semibold text-gold-400">
                  Strategic Advisory
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-white mt-1">
                  Consulting Practice
                </h3>
                <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                  Identifies the underlying problem, determines why it is happening, establishes what should be done, and designs the organizational capability required to solve it.
                </p>

                <div className="mt-6 pt-6 border-t border-navy-800/80">
                  <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3">
                    Core Advisory Domains:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200">
                    <span className="flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                      Corporate &amp; Growth Strategy
                    </span>
                    <span className="flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                      Sales &amp; Pipeline Architecture
                    </span>
                    <span className="flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                      Brand &amp; Market Positioning
                    </span>
                    <span className="flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                      Operations &amp; Governance SOPs
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-navy-800/80">
                <Link
                  href="/what-we-do/consulting"
                  className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-gold-400 hover:text-gold-300 transition-colors"
                >
                  Explore 7 Consulting Practices <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </Link>
              </div>
            </div>

            {/* Engine 2: Project Management */}
            <div className="p-8 rounded-lg bg-navy-900 border border-navy-800 hover:border-gold-500/40 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-sm bg-navy-950 border border-gold-500/40 flex items-center justify-center text-gold-400 mb-6">
                  <Layers className="w-6 h-6" />
                </div>
                <span className="text-xs uppercase tracking-widest font-semibold text-gold-400">
                  Execution Discipline
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-white mt-1">
                  Project Management Practice
                </h3>
                <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                  Provides the governance, milestone tracking, and accountability required to turn approved strategies and complex cross-functional objectives into measurable commercial results.
                </p>

                <div className="mt-6 pt-6 border-t border-navy-800/80">
                  <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3">
                    Execution Control Functions:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200">
                    <span className="flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                      11 Functional PM Domains
                    </span>
                    <span className="flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                      6-Step PM Lifecycle
                    </span>
                    <span className="flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                      Milestone &amp; Budget Governance
                    </span>
                    <span className="flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                      Vendor &amp; Execution Control
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-navy-800/80">
                <Link
                  href="/what-we-do/project-management"
                  className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-gold-400 hover:text-gold-300 transition-colors"
                >
                  Explore Project Management Practice <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Quick Practice Navigation Strip */}
          <div className="p-6 rounded-lg bg-navy-900/60 border border-navy-800">
            <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-navy-800 gap-2">
              <span className="text-xs uppercase tracking-widest font-semibold text-gold-400">
                The Seven Consulting Practices
              </span>
              <Link
                href="/what-we-do"
                className="text-xs font-semibold text-slate-300 hover:text-gold-400 inline-flex items-center gap-1 transition-colors"
              >
                View Full What We Do Architecture <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 pt-4">
              {CONSULTING_PRACTICES.map((p) => (
                <Link
                  key={p.slug}
                  href={`/what-we-do/consulting/${p.slug}`}
                  className="p-3 rounded-sm bg-navy-950/80 border border-navy-800/80 hover:border-gold-500/50 hover:bg-navy-900 transition-all duration-150 group flex items-start gap-2.5"
                >
                  <span className="text-[11px] font-mono text-gold-400 font-semibold mt-0.5">
                    {p.number}.
                  </span>
                  <div>
                    <h4 className="text-xs font-medium text-slate-200 group-hover:text-gold-400 transition-colors leading-tight">
                      {p.title}
                    </h4>
                  </div>
                </Link>
              ))}
              <Link
                href="/what-we-do/project-management"
                className="p-3 rounded-sm bg-navy-950/80 border border-gold-500/30 hover:border-gold-500/70 hover:bg-navy-900 transition-all duration-150 group flex items-start gap-2.5"
              >
                <span className="text-[11px] font-mono text-gold-400 font-semibold mt-0.5">
                  PM.
                </span>
                <div>
                  <h4 className="text-xs font-medium text-gold-300 group-hover:text-gold-200 transition-colors leading-tight">
                    Project Management Hub
                  </h4>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 04: INDUSTRIES & EXPERIENCE
          ========================================================================= */}
      <section className="py-20 lg:py-24 bg-navy-900 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Sector Experience"
            title="Industries served across the regional economy."
            subtitle="Our consulting and project management capabilities are applied across diverse organizational and commercial environments."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
            {INDUSTRY_SECTORS.map((sector) => (
              <Link
                key={sector.slug}
                href={`/industries/${sector.slug}`}
                className="p-3.5 sm:p-4 rounded-md bg-navy-950 border border-navy-800 hover:border-gold-500/60 hover:bg-navy-900 transition-all duration-200 group flex items-center sm:flex-col justify-between text-left"
              >
                <span className="block text-xs font-semibold text-slate-200 group-hover:text-gold-400 transition-colors leading-tight">
                  {sector.name}
                </span>
                <span className="block text-[11px] text-slate-400 group-hover:text-slate-300 sm:mt-2 font-sans shrink-0">
                  View Profile →
                </span>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/industries-experience"
              className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-gold-400 hover:text-gold-300 transition-colors"
            >
              Explore Combined Sector Experience &amp; 11 Client Case Studies <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 05: PRODUCTS & GROWTH SYSTEMS
          ========================================================================= */}
      <section className="py-20 lg:py-24 bg-navy-950 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Turnkey Sector Architectures"
            title="Products &amp; Growth Systems."
            subtitle="Specialized, repeatable solutions designed to solve acute structural challenges within specific industry sectors."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {PRODUCT_SYSTEMS.map((system) => (
              <div
                key={system.slug}
                className="p-5 rounded-lg bg-navy-900 border border-navy-800 hover:border-gold-500/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-gold-400">
                    GROWTH SYSTEM
                  </span>
                  <h4 className="font-display text-lg text-white mt-1">
                    {system.title}
                  </h4>
                  <span className="inline-block mt-2 px-2 py-0.5 rounded text-[10px] bg-navy-950 text-slate-300 border border-navy-800">
                    {system.sector}
                  </span>
                  <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                    {system.problemAddressed}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-navy-800">
                  <Link
                    href={`/products/${system.slug}`}
                    className="text-xs font-semibold text-gold-400 hover:text-gold-300 inline-flex items-center gap-1 transition-colors"
                  >
                    System Blueprint <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/products"
              className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-gold-400 hover:text-gold-300 transition-colors"
            >
              Explore All Products &amp; System Blueprints <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 06: WHY ORIZON (THE FOUNDATIONAL PHILOSOPHY)
          ========================================================================= */}
      <section className="py-20 lg:py-24 bg-navy-900 border-b border-navy-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="The Foundational Principle"
            title="The right solution before the right provider."
            subtitle="Organizations rarely have one isolated problem. Prematurely hiring an agency, vendor, or specialist before uncovering the root cause wastes capital and entrenches failure."
          />

          {/* Four Problem Transformations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
            <div className="p-6 rounded-md bg-navy-950 border border-navy-800 border-l-4 border-l-gold-500">
              <span className="text-xs font-mono font-semibold text-gold-400">
                TRANSFORMATION 01
              </span>
              <h4 className="font-display text-xl text-white mt-1">
                A sales problem may actually be a positioning problem.
              </h4>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Sales reps fail to close deals not because of selling ability, but because the market tiering, target customer definition, or value proposition is flawed.
              </p>
            </div>

            <div className="p-6 rounded-md bg-navy-950 border border-navy-800 border-l-4 border-l-gold-500">
              <span className="text-xs font-mono font-semibold text-gold-400">
                TRANSFORMATION 02
              </span>
              <h4 className="font-display text-xl text-white mt-1">
                A marketing problem may actually be a product problem.
              </h4>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Digital marketing campaigns produce poor return on ad spend not because of ad copy, but because the product lacks distinct market utility or competitive defense.
              </p>
            </div>

            <div className="p-6 rounded-md bg-navy-950 border border-navy-800 border-l-4 border-l-gold-500">
              <span className="text-xs font-mono font-semibold text-gold-400">
                TRANSFORMATION 03
              </span>
              <h4 className="font-display text-xl text-white mt-1">
                An operational problem may actually be a management problem.
              </h4>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Workflow delays and missed customer delivery deadlines are rarely worker failures; they stem from broken governance, unclear accountability, and absent SOPs.
              </p>
            </div>

            <div className="p-6 rounded-md bg-navy-950 border border-navy-800 border-l-4 border-l-gold-500">
              <span className="text-xs font-mono font-semibold text-gold-400">
                TRANSFORMATION 04
              </span>
              <h4 className="font-display text-xl text-white mt-1">
                A growth problem may actually be a capability problem.
              </h4>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Enterprises plateau not because of lack of ambition, but because the internal operating systems, management depth, and tools cannot absorb additional volume.
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/why-orizon"
              className="inline-flex items-center text-sm font-semibold text-gold-400 hover:text-gold-300 transition-colors"
            >
              Learn more about our diagnostic philosophy and 7-step methodology <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 07: FINAL STRATEGIC CTA
          ========================================================================= */}
      <section className="py-20 lg:py-24 bg-navy-950 relative overflow-hidden text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs uppercase tracking-widest font-semibold text-gold-400">
            Strategic Engagement
          </span>
          <h2 className="font-display text-3xl sm:text-5xl text-white font-medium mt-3 leading-tight">
            Tell us what your organization needs to achieve.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed">
            We&apos;ll help determine what it will take to make it possible. The right solution before the right provider.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-8 text-xs font-semibold uppercase tracking-wider text-navy-950 bg-gold-500 hover:bg-gold-400 transition-all duration-200 rounded-sm shadow-xl shadow-gold-500/20"
            >
              Initiate Strategic Discussion
            </Link>
            <Link
              href="/why-orizon"
              className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-8 text-xs font-semibold uppercase tracking-wider text-slate-200 hover:text-white border border-navy-700 hover:border-gold-500/70 hover:bg-navy-900/60 transition-all duration-200 rounded-sm"
            >
              Read Why Orizon →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
