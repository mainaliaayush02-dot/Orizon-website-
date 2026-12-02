import React from 'react';
import Link from 'next/link';
import SectionHeader from '@/components/common/SectionHeader';
import { PRODUCT_SYSTEMS } from '@/data/content';
import { ArrowRight, Layers, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'Products & Growth Systems | Orizon Consulting Group',
  description: 'Specialized solutions and sector-specific Growth Systems designed to solve repeatable structural challenges across hotels, healthcare, jewelry, F&B, and social trusts.',
  alternates: { canonical: '/products' },
};

export default function ProductsPage() {
  return (
    <div className="flex flex-col w-full bg-navy-950">
      {/* HERO */}
      <section className="py-20 lg:py-28 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.16em] font-semibold text-gold-500">
              Turnkey Solution Architectures
            </span>
            <h1 className="font-display font-medium text-4xl sm:text-6xl text-white tracking-tight mt-2">
              Products & Growth Systems.
            </h1>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed font-light">
              Products at Orizon are specialized, sector-specific solution architectures. Distinct from open-ended consulting, they package proven diagnostic logic, modular operating layers, and execution SOPs into repeatable institutional systems.
            </p>
          </div>
        </div>
      </section>

      {/* SYSTEMS PORTFOLIO */}
      <section className="py-24 bg-navy-900 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Approved Initial Portfolio"
            title="Five sector-specific Growth Systems."
            subtitle="Standardized operating systems designed to eliminate industry-specific bottlenecks."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {PRODUCT_SYSTEMS.map((system) => (
              <div
                key={system.slug}
                className="p-8 rounded-lg bg-navy-950 border border-navy-800 hover:border-gold-500/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-gold-500">
                      GROWTH SYSTEM
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-navy-900 text-slate-300 border border-navy-700">
                      {system.sector}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl text-white mt-2">
                    {system.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                    {system.problemAddressed}
                  </p>

                  <div className="mt-6 pt-4 border-t border-navy-800">
                    <span className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold block mb-2">
                      Four Architectural Layers:
                    </span>
                    <ul className="space-y-1.5">
                      {system.layers.map((l) => (
                        <li key={l.number} className="text-xs text-slate-300 flex items-start gap-1.5">
                          <span className="text-gold-500 font-mono font-bold">{l.number}.</span>
                          <span className="text-slate-300 font-medium">{l.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-navy-800">
                  <Link
                    href={`/products/${system.slug}`}
                    className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-gold-400 hover:text-gold-300"
                  >
                    View System Blueprint <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-navy-950 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h3 className="font-display text-3xl text-white">
            Implement a specialized Growth System.
          </h3>
          <p className="text-sm text-slate-400 mt-2">
            Schedule a product consultation to evaluate how these architectures deploy within your operating environment.
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-12 px-7 text-xs font-semibold uppercase tracking-wider text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm"
            >
              Request System Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

