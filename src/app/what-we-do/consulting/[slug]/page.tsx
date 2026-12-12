import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SectionHeader from '@/components/common/SectionHeader';
import { CONSULTING_PRACTICES, CLIENT_ENGAGEMENTS } from '@/data/content';
import { CheckCircle2, ArrowRight } from 'lucide-react';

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
    <div className="flex flex-col w-full bg-white text-ink">
      {/* BLOCK 1: BREADCRUMB & HERO (MIDNIGHT #0E1624) */}
      <section className="py-12 lg:py-16 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-300 mb-6">
            <Link href="/" className="hover:text-gold-400">Home</Link>
            <span>/</span>
            <Link href="/what-we-do" className="hover:text-gold-400">What We Do</Link>
            <span>/</span>
            <Link href="/what-we-do/consulting" className="hover:text-gold-400">Consulting</Link>
            <span>/</span>
            <span className="text-gold-500 font-semibold">{practice.title}</span>
          </nav>

          <div className="max-w-[70ch]">
            <span className="text-xs font-sans tabular-nums uppercase tracking-[0.12em] text-gold-500 font-semibold">
              Practice {practice.number}
            </span>
            <h1 className="font-display font-semibold text-[36px] md:text-[56px] text-white tracking-[0.02em] leading-[1.15] mt-2">
              {practice.title}
            </h1>
            <p className="mt-3 text-base sm:text-lg font-sans font-medium text-gold-500">
              {practice.tagline}
            </p>
            <p className="mt-3 text-base text-slate-200 leading-[1.7] font-normal">
              {practice.abstract}
            </p>
          </div>
        </div>
      </section>

      {/* BLOCK 2: RELEVANT BUSINESS CHALLENGES (WHITE #FFFFFF) */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Diagnostic Contrast"
            title="Business Challenges We Address"
            lightCanvas
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {practice.challenges.map((c, idx) => (
              <div key={idx} className="p-6 rounded-sm bg-pearl border border-slate-200 border-l-4 border-l-gold-700">
                <span className="text-xs font-sans font-semibold text-red-800 uppercase tracking-[0.08em] block mb-1">
                  Symptom Observed
                </span>
                <h3 className="text-base font-sans font-semibold text-ink">
                  &ldquo;{c.symptom}&rdquo;
                </h3>
                <div className="mt-4 pt-4 border-t border-slate-200">
                  <span className="text-xs font-sans font-semibold text-ink uppercase tracking-[0.08em] block mb-1">
                    Diagnosed Root Cause
                  </span>
                  <p className="text-sm text-muted leading-[1.6]">
                    {c.rootCause}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK 3 & 4: SCOPE & SPECIALIZATIONS (WARM SURFACE #F8F6F2) */}
      <section className="py-14 sm:py-16 bg-pearl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Scope of Consulting"
            title={`Advisory Areas in ${practice.title}`}
            lightCanvas
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {practice.specializations.map((spec) => (
              <div key={spec.title} className="p-6 rounded-sm bg-white border border-slate-200">
                <h3 className="font-sans text-base font-semibold text-ink">{spec.title}</h3>
                <p className="text-sm text-muted mt-2 leading-[1.6]">
                  {spec.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK 5: PRACTICE METHODOLOGY (WHITE #FFFFFF) */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Practice Methodology"
            title={`How We Deliver ${practice.title}`}
            lightCanvas
          />

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3.5 text-sm">
            <div className="p-4 rounded-sm bg-pearl border border-slate-200 border-t-4 border-t-gold-700">
              <span className="font-sans tabular-nums text-xs text-ink font-semibold block mb-1">01 · Discover</span>
              <p className="text-xs text-muted leading-relaxed">Stakeholder interviews and financial/market audit.</p>
            </div>
            <div className="p-4 rounded-sm bg-pearl border border-slate-200 border-t-4 border-t-gold-700">
              <span className="font-sans tabular-nums text-xs text-ink font-semibold block mb-1">02 · Diagnose</span>
              <p className="text-xs text-muted leading-relaxed">Root cause isolation and capability deficit mapping.</p>
            </div>
            <div className="p-4 rounded-sm bg-pearl border border-slate-200 border-t-4 border-t-gold-700">
              <span className="font-sans tabular-nums text-xs text-ink font-semibold block mb-1">03 · Design</span>
              <p className="text-xs text-muted leading-relaxed">Target operating model and strategy blueprint.</p>
            </div>
            <div className="p-4 rounded-sm bg-pearl border border-slate-200 border-t-4 border-t-gold-700">
              <span className="font-sans tabular-nums text-xs text-ink font-semibold block mb-1">04 · Validate</span>
              <p className="text-xs text-muted leading-relaxed">Resource stress-testing and executive alignment.</p>
            </div>
            <div className="p-4 rounded-sm bg-pearl border border-slate-200 border-t-4 border-t-gold-700">
              <span className="font-sans tabular-nums text-xs text-ink font-semibold block mb-1">05 · Convert</span>
              <p className="text-xs text-muted leading-relaxed">Operationalizing into structured execution roadmaps.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 6: MEASURABLE TARGET OUTCOMES (WARM SURFACE #F8F6F2) */}
      <section className="py-14 sm:py-16 bg-pearl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Target Objectives"
            title="Expected Organizational Outcomes"
            subtitle="Outcomes reflect target milestones established with leadership rather than unverified guarantees."
            lightCanvas
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {practice.targetOutcomes.map((outcome, idx) => (
              <div key={idx} className="p-6 rounded-sm bg-white border border-slate-200 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-gold-700 shrink-0 mt-0.5" />
                <p className="text-sm text-ink font-normal leading-relaxed">{outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK 7: RELATED ENGAGEMENTS (WHITE #FFFFFF) */}
      {relatedEngagements.length > 0 && (
        <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Case Experience"
              title="Related Client Engagements"
              lightCanvas
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedEngagements.map((e) => (
                <div key={e.slug} className="p-6 rounded-sm bg-pearl border border-slate-200 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-sans font-semibold uppercase tracking-[0.08em] text-ink">
                      {e.clientName}
                    </span>
                    <h3 className="font-sans text-lg font-semibold text-ink mt-1">{e.title}</h3>
                    <p className="text-sm text-muted mt-2 leading-relaxed">{e.executiveSummary}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-200">
                    <Link
                      href={`/engagements/${e.slug}`}
                      className="text-xs font-sans font-semibold uppercase tracking-[0.08em] text-ink hover:text-gold-700 inline-flex items-center gap-1.5"
                    >
                      Read Engagement Details <ArrowRight className="w-3.5 h-3.5 text-gold-700" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* BLOCK 8: INQUIRY CTA (MIDNIGHT #0E1624) */}
      <section className="py-14 sm:py-16 bg-navy-950 text-white text-center border-b border-navy-800">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-display font-semibold text-[30px] md:text-[42px] text-white leading-[1.15]">
            Discuss your requirement in {practice.title}.
          </h2>
          <p className="text-base text-slate-200 mt-3 max-w-[70ch] mx-auto leading-[1.7]">
            Schedule an initial confidential consultation with our specialized practice leaders.
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-11 px-7 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm transition-colors"
            >
              Consult On {practice.title}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
