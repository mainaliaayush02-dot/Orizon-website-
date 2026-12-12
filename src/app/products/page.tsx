import React from 'react';
import Link from 'next/link';
import SectionHeader from '@/components/common/SectionHeader';
import { PRODUCT_SYSTEMS } from '@/data/content';
import { ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Products & Growth Systems | Orizon Consulting Group',
  description:
    'Specialized solutions and sector-specific Growth Systems designed to solve repeatable structural challenges across hotels, healthcare, jewelry, F&B, and social trusts.',
  alternates: { canonical: '/products' },
};

export default function ProductsPage() {
  return (
    <div className="flex flex-col w-full bg-white text-ink">
      {/* HERO (MIDNIGHT #0E1624) */}
      <section className="py-12 lg:py-16 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-[70ch]">
            <span className="text-xs font-sans uppercase tracking-[0.12em] font-semibold text-gold-500">
              Turnkey Solution Architectures
            </span>
            <h1 className="font-display font-semibold text-[36px] md:text-[56px] text-white tracking-[0.02em] leading-[1.15] mt-2">
              Products &amp; Growth Systems.
            </h1>
            <p className="mt-4 text-base text-slate-200 leading-[1.7] font-normal">
              Specialized, sector-specific operating architectures packaging proven diagnostic logic, modular workflows, and execution SOPs into repeatable institutional systems.
            </p>
          </div>
        </div>
      </section>

      {/* SYSTEMS PORTFOLIO (WHITE #FFFFFF) */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Portfolio"
            title="Five Sector-Specific Growth Systems"
            subtitle="Standardized operating systems designed to eliminate industry-specific structural bottlenecks."
            lightCanvas
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCT_SYSTEMS.map((system) => (
              <div
                key={system.slug}
                className="p-6 sm:p-7 rounded-sm bg-pearl border border-slate-200 hover:border-gold-700 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-sans tabular-nums uppercase font-semibold tracking-[0.08em] text-ink">
                      Growth System
                    </span>
                    <span className="px-2.5 py-0.5 rounded-sm text-[11px] font-sans bg-white text-ink border border-slate-200">
                      {system.sector}
                    </span>
                  </div>
                  <h3 className="font-sans text-xl font-semibold text-ink mt-2">
                    {system.title}
                  </h3>
                  <p className="text-sm text-muted mt-2.5 leading-[1.6]">
                    {system.problemAddressed}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-200">
                    <span className="text-xs font-sans uppercase tracking-[0.08em] text-ink font-semibold block mb-2">
                      Four Architectural Layers
                    </span>
                    <ul className="space-y-1.5">
                      {system.layers.map((l) => (
                        <li key={l.number} className="text-xs text-muted flex items-start gap-2">
                          <span className="text-ink font-sans tabular-nums font-semibold">
                            {l.number}.
                          </span>
                          <span className="text-ink font-medium">{l.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200">
                  <Link
                    href={`/products/${system.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-ink hover:text-gold-700 transition-colors"
                  >
                    View System Blueprint <ArrowRight className="w-3.5 h-3.5 text-gold-700" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA (MIDNIGHT #0E1624) */}
      <section className="py-14 sm:py-16 bg-navy-950 text-white text-center border-b border-navy-800">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-display font-semibold text-[30px] md:text-[42px] text-white leading-[1.15]">
            Implement a specialized Growth System.
          </h2>
          <p className="text-base text-slate-200 mt-3 max-w-[70ch] mx-auto leading-[1.7]">
            Schedule a product consultation to evaluate how these architectures deploy within your operating environment.
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-11 px-7 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm transition-colors"
            >
              Request System Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
