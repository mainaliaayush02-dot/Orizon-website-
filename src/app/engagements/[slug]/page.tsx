import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CLIENT_ENGAGEMENTS, INDUSTRY_SECTORS } from '@/data/content';
import { CheckCircle2, ArrowRight } from 'lucide-react';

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
    <div className="flex flex-col w-full bg-navy-950">
      {/* 1. BREADCRUMB & HEADER */}
      <section className="py-16 sm:py-24 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6">
            <Link href="/" className="hover:text-gold-400">Home</Link>
            <span>/</span>
            <Link href="/industries-experience" className="hover:text-gold-400">Experience</Link>
            <span>/</span>
            <span className="text-gold-500 font-semibold">{engagement.clientName}</span>
          </nav>

          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs font-mono font-bold text-gold-500 uppercase tracking-widest">
                VERIFIED ENGAGEMENT
              </span>
              {parentIndustry && (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-navy-900 border border-navy-700 text-slate-300">
                  {parentIndustry.name}
                </span>
              )}
            </div>
            <h1 className="font-display font-medium text-4xl sm:text-6xl text-white tracking-tight mt-2">
              {engagement.clientName}
            </h1>
            <p className="mt-4 text-xl sm:text-2xl font-display italic text-gold-400/90 font-normal">
              {engagement.title}
            </p>
            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed font-light">
              {engagement.executiveSummary}
            </p>
          </div>
        </div>
      </section>

      {/* 2 & 3. BACKGROUND & CHALLENGE */}
      <section className="py-20 bg-navy-900 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Background */}
            <div className="p-8 rounded-lg bg-navy-950 border border-navy-800">
              <span className="text-xs font-mono text-gold-500 font-bold uppercase tracking-wider block mb-2">
                01. PROJECT BACKGROUND
              </span>
              <h3 className="font-display text-2xl text-white mb-3">Organizational Context</h3>
              <p className="text-sm text-slate-300 leading-relaxed font-light">
                {engagement.background}
              </p>
            </div>

            {/* Challenge */}
            <div className="p-8 rounded-lg bg-navy-950 border border-navy-800">
              <span className="text-xs font-mono text-red-400 font-bold uppercase tracking-wider block mb-2">
                02. THE BUSINESS CHALLENGE
              </span>
              <h3 className="font-display text-2xl text-white mb-3">Presenting Symptom vs. Diagnosed Reality</h3>
              <p className="text-sm text-slate-300 leading-relaxed font-light">
                {engagement.challenge}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4 & 5. OBJECTIVES & ORIZON'S ROLE */}
      <section className="py-20 bg-navy-950 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Objectives */}
            <div>
              <span className="text-xs font-mono text-gold-500 font-bold uppercase tracking-wider block mb-2">
                03. STRATEGIC OBJECTIVES
              </span>
              <h3 className="font-display text-3xl text-white mb-6">Commissioned Goals</h3>
              <ul className="space-y-3">
                {engagement.objectives.map((obj, i) => (
                  <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-500 mt-1 shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Orizon's Role */}
            <div className="p-8 rounded-lg bg-navy-900 border border-navy-800">
              <span className="text-xs font-mono text-gold-500 font-bold uppercase tracking-wider block mb-2">
                04. ORIZON&apos;S MANDATE
              </span>
              <h3 className="font-display text-2xl text-white mb-3">Institutional Role</h3>
              <p className="text-sm font-semibold text-gold-400 mb-3">
                {engagement.orizonRole}
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                Acting as strategic advisor, diagnostic architect, and project execution governance partner to ensure structured milestone realization.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6 & 7. SOLUTION ARCHITECTURE & EXECUTION */}
      <section className="py-20 bg-navy-900 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Solution Architecture */}
            <div className="p-8 rounded-lg bg-navy-950 border border-navy-800">
              <span className="text-xs font-mono text-gold-500 font-bold uppercase tracking-wider block mb-2">
                05. SOLUTION ARCHITECTURE
              </span>
              <h3 className="font-display text-2xl text-white mb-3">Strategy & System Design</h3>
              <p className="text-sm text-slate-300 leading-relaxed font-light">
                {engagement.solutionArchitecture}
              </p>
            </div>

            {/* Execution */}
            <div className="p-8 rounded-lg bg-navy-950 border border-navy-800">
              <span className="text-xs font-mono text-gold-500 font-bold uppercase tracking-wider block mb-2">
                06. PROJECT EXECUTION
              </span>
              <h3 className="font-display text-2xl text-white mb-3">Governed Implementation</h3>
              <p className="text-sm text-slate-300 leading-relaxed font-light">
                {engagement.execution}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. VERIFIED OUTCOMES */}
      <section className="py-20 bg-navy-950 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-mono text-gold-500 font-bold uppercase tracking-wider block mb-2">
            07. VERIFIED RESULTS
          </span>
          <h3 className="font-display text-3xl text-white mb-6">
            Documented organizational impact.
          </h3>
          <p className="text-xs text-slate-500 mb-8 italic">
            *In accordance with Orizon&apos;s credibility mandate, outcomes reflect qualitative strategic milestones verified by client leadership.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {engagement.verifiedOutcomes.map((outcome, idx) => (
              <div key={idx} className="p-6 rounded bg-navy-900 border border-navy-800 flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-gold-500 mt-2 shrink-0" />
                <p className="text-sm text-slate-300 font-light">{outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9 & 10. CROSS-LINKS & CTA */}
      <section className="py-20 bg-navy-900 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h3 className="font-display text-3xl text-white">
            Achieve similar strategic clarity for your organization.
          </h3>
          <p className="text-sm text-slate-400 mt-2">
            Contact Orizon to explore how our diagnostic consulting and project execution model applies to your sector.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-12 px-7 text-xs font-semibold uppercase tracking-wider text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm"
            >
              Discuss Your Requirement
            </Link>
            {parentIndustry && (
              <Link
                href={`/industries/${parentIndustry.slug}`}
                className="inline-flex items-center justify-center h-12 px-7 text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white border border-slate-700 rounded-sm"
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

