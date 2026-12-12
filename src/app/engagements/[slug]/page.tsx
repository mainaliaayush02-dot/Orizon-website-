import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SectionHeader from '@/components/common/SectionHeader';
import { CLIENT_ENGAGEMENTS, INDUSTRY_SECTORS } from '@/data/content';
import { CheckCircle2 } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CLIENT_ENGAGEMENTS.map((e) => ({
    slug: e.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const engagement = CLIENT_ENGAGEMENTS.find((e) => e.slug === slug);
  if (!engagement) return { title: 'Case Study Not Found' };
  return {
    title: `${engagement.clientName} Case Study | Orizon Consulting Group`,
    description: engagement.executiveSummary,
    alternates: { canonical: `/engagements/${slug}` },
  };
}

export default async function EngagementDetailPage({ params }: Props) {
  const { slug } = await params;
  const engagement = CLIENT_ENGAGEMENTS.find((e) => e.slug === slug);

  if (!engagement) {
    notFound();
  }

  const parentIndustry = INDUSTRY_SECTORS.find((s) => s.slug === engagement.sectorSlug);

  return (
    <div className="flex flex-col w-full bg-white text-ink">
      {/* 1. BREADCRUMB & HEADER (MIDNIGHT #0E1624) */}
      <section className="py-12 lg:py-16 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-300 mb-6">
            <Link href="/" className="hover:text-gold-400">Home</Link>
            <span>/</span>
            <Link href="/industries-experience" className="hover:text-gold-400">Experience</Link>
            <span>/</span>
            <span className="text-gold-500 font-semibold">{engagement.clientName}</span>
          </nav>

          <div className="max-w-[70ch]">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="text-xs font-sans font-semibold text-gold-500 uppercase tracking-[0.12em]">
                Client Engagement
              </span>
              {parentIndustry && (
                <span className="px-2.5 py-0.5 rounded-sm text-xs font-sans bg-navy-900 border border-navy-700 text-slate-200">
                  {parentIndustry.name}
                </span>
              )}
            </div>
            <h1 className="font-display font-semibold text-[36px] md:text-[56px] text-white tracking-[0.02em] leading-[1.15] mt-2">
              {engagement.clientName}
            </h1>
            <p className="mt-3 text-base sm:text-lg font-sans font-medium text-gold-500">
              {engagement.title}
            </p>
            <p className="mt-3 text-base text-slate-200 leading-[1.7] font-normal">
              {engagement.executiveSummary}
            </p>
          </div>
        </div>
      </section>

      {/* 2 & 3. BACKGROUND & CHALLENGE (WHITE #FFFFFF) */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 sm:p-8 rounded-sm bg-pearl border border-slate-200 border-l-4 border-l-gold-700">
              <span className="text-xs font-sans tabular-nums text-ink font-semibold uppercase tracking-[0.08em] block mb-1.5">
                01 · Project Background
              </span>
              <h2 className="font-sans text-xl font-semibold text-ink mb-3">Organizational Context</h2>
              <p className="text-sm sm:text-base text-muted leading-[1.7]">
                {engagement.background}
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-sm bg-pearl border border-slate-200 border-l-4 border-l-red-700">
              <span className="text-xs font-sans tabular-nums text-red-800 font-semibold uppercase tracking-[0.08em] block mb-1.5">
                02 · The Business Challenge
              </span>
              <h2 className="font-sans text-xl font-semibold text-ink mb-3">Symptom vs. Root Cause</h2>
              <p className="text-sm sm:text-base text-muted leading-[1.7]">
                {engagement.challenge}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4 & 5. OBJECTIVES & ORIZON'S ROLE (WARM SURFACE #F8F6F2) */}
      <section className="py-14 sm:py-16 bg-pearl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div>
              <span className="text-xs font-sans tabular-nums text-ink font-semibold uppercase tracking-[0.08em] block mb-1.5">
                03 · Strategic Objectives
              </span>
              <h2 className="font-sans text-xl sm:text-2xl font-semibold text-ink mb-5">
                Commissioned Goals
              </h2>
              <ul className="space-y-3">
                {engagement.objectives.map((obj, i) => (
                  <li key={i} className="text-sm sm:text-base text-muted flex items-start gap-2.5 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-gold-700 mt-1 shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 sm:p-8 rounded-sm bg-white border border-slate-200 border-t-4 border-t-gold-700">
              <span className="text-xs font-sans tabular-nums text-ink font-semibold uppercase tracking-[0.08em] block mb-1.5">
                04 · Orizon&apos;s Mandate
              </span>
              <h3 className="font-sans text-xl font-semibold text-ink mb-2">Institutional Role</h3>
              <p className="text-sm font-semibold text-ink mb-3">
                {engagement.orizonRole}
              </p>
              <p className="text-sm text-muted leading-[1.7]">
                Acting as strategic advisor, diagnostic architect, and execution governance partner to support milestone realization.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6 & 7. SOLUTION ARCHITECTURE & EXECUTION (WHITE #FFFFFF) */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 sm:p-8 rounded-sm bg-pearl border border-slate-200">
              <span className="text-xs font-sans tabular-nums text-ink font-semibold uppercase tracking-[0.08em] block mb-1.5">
                05 · Solution Architecture
              </span>
              <h3 className="font-sans text-xl font-semibold text-ink mb-3">Strategy &amp; System Design</h3>
              <p className="text-sm sm:text-base text-muted leading-[1.7]">
                {engagement.solutionArchitecture}
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-sm bg-pearl border border-slate-200">
              <span className="text-xs font-sans tabular-nums text-ink font-semibold uppercase tracking-[0.08em] block mb-1.5">
                06 · Project Execution
              </span>
              <h3 className="font-sans text-xl font-semibold text-ink mb-3">Governed Implementation</h3>
              <p className="text-sm sm:text-base text-muted leading-[1.7]">
                {engagement.execution}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. VERIFIED OUTCOMES (WARM SURFACE #F8F6F2) */}
      <section className="py-14 sm:py-16 bg-pearl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="07 · Documented Impact"
            title="Verified Organizational Outcomes"
            subtitle="Outcomes reflect qualitative strategic milestones confirmed with client leadership."
            lightCanvas
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {engagement.verifiedOutcomes.map((outcome, idx) => (
              <div key={idx} className="p-6 rounded-sm bg-white border border-slate-200 flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-gold-700 mt-2 shrink-0" />
                <p className="text-sm text-ink leading-relaxed">{outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9 & 10. CROSS-LINKS & CTA (MIDNIGHT #0E1624) */}
      <section className="py-14 sm:py-16 bg-navy-950 text-white text-center border-b border-navy-800">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-display font-semibold text-[30px] md:text-[42px] text-white leading-[1.15]">
            Achieve similar strategic clarity for your organization.
          </h2>
          <p className="text-base text-slate-200 mt-3 max-w-[70ch] mx-auto leading-[1.7]">
            Contact Orizon to explore how our diagnostic consulting and project execution model applies to your sector.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center h-11 px-7 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm transition-colors"
            >
              Discuss Your Requirement
            </Link>
            {parentIndustry && (
              <Link
                href={`/industries/${parentIndustry.slug}`}
                className="w-full sm:w-auto inline-flex items-center justify-center h-11 px-7 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-white border border-gold-700 hover:border-gold-500 rounded-sm transition-colors"
              >
                More in {parentIndustry.name} →
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
