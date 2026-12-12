import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SectionHeader from '@/components/common/SectionHeader';
import { PRODUCT_SYSTEMS, CLIENT_ENGAGEMENTS } from '@/data/content';
import { CheckCircle2, ArrowRight, FileDown } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCT_SYSTEMS.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const system = PRODUCT_SYSTEMS.find((p) => p.slug === slug);
  if (!system) return { title: 'Product Not Found' };
  return {
    title: `${system.title} | Orizon Consulting Group`,
    description: system.problemAddressed,
    alternates: { canonical: `/products/${slug}` },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const system = PRODUCT_SYSTEMS.find((p) => p.slug === slug);

  if (!system) {
    notFound();
  }

  const relatedEngagements = CLIENT_ENGAGEMENTS.filter((e) =>
    system.relatedEngagementSlugs.includes(e.slug)
  );

  return (
    <div className="flex flex-col w-full bg-white text-ink">
      {/* 1. BREADCRUMB & HERO (MIDNIGHT #0E1624) */}
      <section className="py-12 lg:py-16 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-300 mb-6">
            <Link href="/" className="hover:text-gold-400">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-gold-400">Products</Link>
            <span>/</span>
            <span className="text-gold-500 font-semibold">{system.title}</span>
          </nav>

          <div className="max-w-[70ch]">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="text-xs font-sans font-semibold text-gold-500 uppercase tracking-[0.12em]">
                Sector Growth System
              </span>
              <span className="px-2.5 py-0.5 rounded-sm text-xs font-sans bg-navy-900 border border-navy-700 text-slate-200">
                {system.sector}
              </span>
            </div>
            <h1 className="font-display font-semibold text-[36px] md:text-[56px] text-white tracking-[0.02em] leading-[1.15] mt-2">
              {system.title}
            </h1>
            <p className="mt-4 text-base text-slate-200 leading-[1.7] font-normal">
              {system.problemAddressed}
            </p>
          </div>
        </div>
      </section>

      {/* 2. ARCHITECTURAL LAYERS (WHITE #FFFFFF) */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="System Anatomy"
            title="Four Interconnected Operating Layers"
            lightCanvas
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {system.layers.map((layer) => (
              <div key={layer.number} className="p-6 sm:p-7 rounded-sm bg-pearl border border-slate-200 border-l-4 border-l-gold-700">
                <span className="font-sans tabular-nums text-xs font-semibold text-ink uppercase tracking-[0.08em]">
                  Layer {layer.number}
                </span>
                <h3 className="font-sans text-xl font-semibold text-ink mt-1.5">
                  {layer.title}
                </h3>
                <p className="text-sm text-muted mt-2.5 leading-[1.7]">
                  {layer.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. IMPLEMENTATION METHODOLOGY (WARM SURFACE #F8F6F2) */}
      <section className="py-14 sm:py-16 bg-pearl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Deployment Protocol"
                title="Implementation & Governance"
                lightCanvas
              />
            </div>
            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 rounded-sm bg-white border border-slate-200">
                <p className="text-base text-muted leading-[1.7] max-w-[70ch]">
                  {system.methodology}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. EXPECTED TARGET OUTCOMES (WHITE #FFFFFF) */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Target Impact"
            title="Target Organizational Outcomes"
            subtitle="Outcomes reflect target milestones established during system deployment."
            lightCanvas
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {system.targetOutcomes.map((outcome, idx) => (
              <div key={idx} className="p-6 rounded-sm bg-pearl border border-slate-200 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-gold-700 shrink-0 mt-0.5" />
                <p className="text-sm text-ink font-normal leading-relaxed">{outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. RELATED ENGAGEMENTS (WARM SURFACE #F8F6F2) */}
      {relatedEngagements.length > 0 && (
        <section className="py-14 sm:py-16 bg-pearl border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Proven Application"
              title="Related Engagements"
              lightCanvas
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedEngagements.map((e) => (
                <div key={e.slug} className="p-6 rounded-sm bg-white border border-slate-200">
                  <span className="text-xs font-sans font-semibold uppercase tracking-[0.08em] text-ink">
                    {e.clientName}
                  </span>
                  <h3 className="font-sans text-lg font-semibold text-ink mt-1">{e.title}</h3>
                  <p className="text-sm text-muted mt-2 leading-relaxed">{e.executiveSummary}</p>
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

      {/* 6. CTA (MIDNIGHT #0E1624) */}
      <section className="py-14 sm:py-16 bg-navy-950 text-white text-center border-b border-navy-800">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-display font-semibold text-[30px] md:text-[42px] text-white leading-[1.15]">
            Deploy the {system.title} in your organization.
          </h2>
          <p className="text-base text-slate-200 mt-3 max-w-[70ch] mx-auto leading-[1.7]">
            Schedule an executive review session to evaluate readiness for system deployment.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-11 px-7 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm transition-colors"
            >
              Request System Consultation
            </Link>
            <div className="text-xs text-slate-300 flex items-center gap-1.5 font-sans">
              <FileDown className="w-4 h-4 text-gold-500" /> Executive brief available upon consultation
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
