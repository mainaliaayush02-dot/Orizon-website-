import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CONSULTING_PRACTICES, CLIENT_ENGAGEMENTS } from '@/data/content';
import { CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CONSULTING_PRACTICES.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const practice = CONSULTING_PRACTICES.find((p) => p.slug === slug);
  if (!practice) return { title: 'Practice Not Found' };
  return {
    title: `${practice.title} Consulting | Orizon Consulting Group`,
    description: practice.abstract,
    alternates: { canonical: `/what-we-do/consulting/${slug}` },
  };
}

export default async function ConsultingDetailPage({ params }: Props) {
  const { slug } = await params;
  const practice = CONSULTING_PRACTICES.find((p) => p.slug === slug);

  if (!practice) {
    notFound();
  }

  const relatedEngagements = CLIENT_ENGAGEMENTS.filter((e) =>
    practice.relatedEngagementSlugs.includes(e.slug)
  );

  return (
    <div className="flex flex-col w-full bg-navy-950">
      {/* BLOCK 1: BREADCRUMB & HERO */}
      <section className="py-16 sm:py-24 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6">
            <Link href="/" className="hover:text-gold-400">Home</Link>
            <span>/</span>
            <Link href="/what-we-do" className="hover:text-gold-400">What We Do</Link>
            <span>/</span>
            <Link href="/what-we-do/consulting" className="hover:text-gold-400">Consulting</Link>
            <span>/</span>
            <span className="text-gold-500 font-semibold">{practice.title}</span>
          </nav>

          <div className="max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold">
              PRACTICE {practice.number}
            </span>
            <h1 className="font-display font-medium text-4xl sm:text-6xl text-white tracking-tight mt-2">
              {practice.title}
            </h1>
            <p className="mt-4 text-xl font-display italic text-gold-400/90 font-normal">
              &ldquo;{practice.tagline}&rdquo;
            </p>
            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed font-light">
              {practice.abstract}
            </p>
          </div>
        </div>
      </section>

      {/* BLOCK 2: RELEVANT BUSINESS CHALLENGES */}
      <section className="py-20 bg-navy-900 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xs uppercase tracking-widest font-semibold text-gold-500 mb-2">
            Diagnostic Contrast
          </h2>
          <h3 className="font-display text-3xl text-white mb-8">
            Relevant business challenges we address.
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {practice.challenges.map((c, idx) => (
              <div key={idx} className="p-6 rounded-lg bg-navy-950 border border-navy-800">
                <span className="text-[11px] font-mono text-red-400 uppercase tracking-wider block mb-1">
                  VISIBLE SYMPTOM OBSERVED:
                </span>
                <h4 className="text-base font-semibold text-white">
                  &ldquo;{c.symptom}&rdquo;
                </h4>
                <div className="mt-4 pt-4 border-t border-navy-800">
                  <span className="text-[11px] font-mono text-gold-500 uppercase tracking-wider block mb-1">
                    DIAGNOSED ROOT CAUSE:
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {c.rootCause}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK 3 & 4: SCOPE & SPECIALIZATIONS */}
      <section className="py-24 bg-navy-950 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xs uppercase tracking-widest font-semibold text-gold-500 mb-2">
            Scope of Consulting
          </h2>
          <h3 className="font-display text-3xl text-white mb-10">
            Specialized advisory areas in {practice.title}.
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {practice.specializations.map((spec) => (
              <div key={spec.title} className="p-6 rounded bg-navy-900 border border-navy-800">
                <h4 className="font-display text-xl text-white">{spec.title}</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  {spec.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK 5: PRACTICE METHODOLOGY */}
      <section className="py-20 bg-navy-900 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xs uppercase tracking-widest font-semibold text-gold-500 mb-2">
            Practice Methodology
          </h2>
          <h3 className="font-display text-3xl text-white mb-8">
            How we deliver {practice.title} consulting.
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
            <div className="p-4 rounded bg-navy-950 border border-navy-800">
              <span className="font-mono text-gold-500 font-bold block mb-1">01. DISCOVER</span>
              <p className="text-slate-400">Stakeholder interviews and financial/market audit.</p>
            </div>
            <div className="p-4 rounded bg-navy-950 border border-navy-800">
              <span className="font-mono text-gold-500 font-bold block mb-1">02. DIAGNOSE</span>
              <p className="text-slate-400">Root cause isolation and capability deficit mapping.</p>
            </div>
            <div className="p-4 rounded bg-navy-950 border border-navy-800">
              <span className="font-mono text-gold-500 font-bold block mb-1">03. DESIGN</span>
              <p className="text-slate-400">Target operating model and strategy blueprint.</p>
            </div>
            <div className="p-4 rounded bg-navy-950 border border-navy-800">
              <span className="font-mono text-gold-500 font-bold block mb-1">04. VALIDATE</span>
              <p className="text-slate-400">Resource stress-testing and executive alignment.</p>
            </div>
            <div className="p-4 rounded bg-navy-950 border border-navy-800">
              <span className="font-mono text-gold-500 font-bold block mb-1">05. CONVERT</span>
              <p className="text-slate-400">Operationalizing into structured execution roadmaps.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 6: MEASURABLE TARGET OUTCOMES */}
      <section className="py-20 bg-navy-950 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xs uppercase tracking-widest font-semibold text-gold-500 mb-2">
            Target Objectives
          </h2>
          <h3 className="font-display text-3xl text-white mb-6">
            Expected organizational outcomes.
          </h3>
          <p className="text-xs text-slate-500 mb-8 italic">
            *Orizon treats outcomes as rigorous target milestones established with leadership, never as unverified guaranteed marketing claims.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {practice.targetOutcomes.map((outcome, idx) => (
              <div key={idx} className="p-6 rounded bg-navy-900 border border-navy-800 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <p className="text-sm text-slate-300 font-light">{outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK 7: RELATED ENGAGEMENTS */}
      {relatedEngagements.length > 0 && (
        <section className="py-20 bg-navy-900 border-b border-navy-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xs uppercase tracking-widest font-semibold text-gold-500 mb-2">
              Case Experience
            </h2>
            <h3 className="font-display text-3xl text-white mb-8">
              Related client engagements.
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedEngagements.map((e) => (
                <div key={e.slug} className="p-6 rounded bg-navy-950 border border-navy-800 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-gold-500">
                      {e.clientName}
                    </span>
                    <h4 className="font-display text-xl text-white mt-1">{e.title}</h4>
                    <p className="text-xs text-slate-300 mt-2">{e.executiveSummary}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-navy-800">
                    <Link
                      href={`/engagements/${e.slug}`}
                      className="text-xs font-semibold text-gold-400 hover:text-gold-300 inline-flex items-center gap-1"
                    >
                      Read Engagement Details <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* BLOCK 8: INQUIRY CTA */}
      <section className="py-20 bg-navy-950 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h3 className="font-display text-3xl text-white">
            Discuss your requirement in {practice.title}.
          </h3>
          <p className="text-sm text-slate-400 mt-2">
            Schedule an initial confidential consultation with our specialized practice leaders.
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-12 px-7 text-xs font-semibold uppercase tracking-wider text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm"
            >
              Consult On {practice.title}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

