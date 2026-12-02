import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PRODUCT_SYSTEMS, CLIENT_ENGAGEMENTS } from '@/data/content';
import { CheckCircle2, ArrowRight, Layers, FileDown } from 'lucide-react';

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
    <div className="flex flex-col w-full bg-navy-950">
      {/* 1. BREADCRUMB & HERO */}
      <section className="py-16 sm:py-24 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6">
            <Link href="/" className="hover:text-gold-400">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-gold-400">Products</Link>
            <span>/</span>
            <span className="text-gold-500 font-semibold">{system.title}</span>
          </nav>

          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs font-mono font-bold text-gold-500 uppercase tracking-widest">
                SECTOR GROWTH SYSTEM
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-navy-900 border border-navy-700 text-slate-300">
                {system.sector}
              </span>
            </div>
            <h1 className="font-display font-medium text-4xl sm:text-6xl text-white tracking-tight mt-2">
              {system.title}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed font-light">
              {system.problemAddressed}
            </p>
          </div>
        </div>
      </section>

      {/* 2. ARCHITECTURAL LAYERS */}
      <section className="py-20 bg-navy-900 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs uppercase tracking-widest font-semibold text-gold-500 block mb-2">
            System Anatomy
          </span>
          <h2 className="font-display text-3xl text-white mb-10">
            Four interconnected operating layers.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {system.layers.map((layer) => (
              <div key={layer.number} className="p-8 rounded-lg bg-navy-950 border border-navy-800">
                <span className="font-mono text-xs font-bold text-gold-500">
                  LAYER {layer.number}
                </span>
                <h3 className="font-display text-2xl text-white mt-1">
                  {layer.title}
                </h3>
                <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                  {layer.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. IMPLEMENTATION METHODOLOGY */}
      <section className="py-20 bg-navy-950 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs uppercase tracking-widest font-semibold text-gold-500 block mb-2">
                Deployment Protocol
              </span>
              <h2 className="font-display text-3xl text-white">
                Implementation & Governance.
              </h2>
            </div>
            <div className="lg:col-span-7">
              <div className="p-8 rounded-lg bg-navy-900 border border-navy-800">
                <p className="text-sm text-slate-300 leading-relaxed">
                  {system.methodology}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. EXPECTED TARGET OUTCOMES */}
      <section className="py-20 bg-navy-900 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs uppercase tracking-widest font-semibold text-gold-500 block mb-2">
            Target Impact
          </span>
          <h2 className="font-display text-3xl text-white mb-6">
            Target organizational outcomes.
          </h2>
          <p className="text-xs text-slate-500 mb-8 italic">
            *Outcomes reflect rigorous target milestones designed during system deployment.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {system.targetOutcomes.map((outcome, idx) => (
              <div key={idx} className="p-6 rounded bg-navy-950 border border-navy-800 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <p className="text-sm text-slate-300 font-light">{outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. RELATED ENGAGEMENTS */}
      {relatedEngagements.length > 0 && (
        <section className="py-20 bg-navy-950 border-b border-navy-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xs uppercase tracking-widest font-semibold text-gold-500 mb-2">
              Proven Application
            </h2>
            <h3 className="font-display text-3xl text-white mb-8">
              Related verified engagements.
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedEngagements.map((e) => (
                <div key={e.slug} className="p-6 rounded bg-navy-900 border border-navy-800">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-500">
                    {e.clientName}
                  </span>
                  <h4 className="font-display text-xl text-white mt-1">{e.title}</h4>
                  <p className="text-xs text-slate-300 mt-2">{e.executiveSummary}</p>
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

      {/* 6. CTA & DOWNLOAD */}
      <section className="py-20 bg-navy-900 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h3 className="font-display text-3xl text-white">
            Deploy the {system.title} in your organization.
          </h3>
          <p className="text-sm text-slate-400 mt-2">
            Schedule an executive review session to audit your readiness for system deployment.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-12 px-7 text-xs font-semibold uppercase tracking-wider text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm"
            >
              Request System Consultation
            </Link>
            <div className="text-xs text-slate-500 flex items-center gap-1.5 font-mono">
              <FileDown className="w-4 h-4 text-gold-500" /> Executive brief available upon consultation
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

