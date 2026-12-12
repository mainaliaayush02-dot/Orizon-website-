'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PRODUCT_SYSTEMS } from '@/data/content';
import { ArrowRight, Layers } from 'lucide-react';

export default function GrowthSystemsShowcase() {
  const [selectedSlug, setSelectedSlug] = useState<string>(PRODUCT_SYSTEMS[0].slug);

  const selectedSystem =
    PRODUCT_SYSTEMS.find((s) => s.slug === selectedSlug) ?? PRODUCT_SYSTEMS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Sector System Selector (5 cols) */}
      <div className="lg:col-span-5 space-y-2">
        {PRODUCT_SYSTEMS.map((system, idx) => {
          const isSelected = system.slug === selectedSystem.slug;
          return (
            <div
              key={system.slug}
              className={`flex items-center justify-between rounded-sm border transition-colors ${
                isSelected
                  ? 'bg-navy-900 border-gold-500'
                  : 'bg-navy-900/40 border-navy-800 hover:border-gold-700'
              }`}
            >
              <button
                type="button"
                onClick={() => setSelectedSlug(system.slug)}
                className="flex-1 text-left px-4 py-3.5 focus:outline-none"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-sans font-semibold text-gold-500 tabular-nums">
                    0{idx + 1}
                  </span>
                  <div>
                    <p className="text-sm font-sans font-medium text-white">
                      {system.title}
                    </p>
                    <p className="text-xs font-sans text-slate-300 mt-0.5">
                      {system.sector}
                    </p>
                  </div>
                </div>
              </button>
              <Link
                href={`/products/${system.slug}`}
                aria-label={`Open ${system.title} blueprint`}
                className="px-3.5 py-3.5 text-slate-300 hover:text-gold-400 transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          );
        })}
      </div>

      {/* Right Active System Architecture Preview (7 cols) */}
      <div className="lg:col-span-7 p-6 sm:p-8 rounded-sm bg-navy-900 border border-navy-800">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-navy-800">
          <span className="text-xs font-sans font-semibold uppercase tracking-[0.1em] text-gold-500">
            {selectedSystem.sector}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-sans text-slate-300">
            <Layers className="w-3.5 h-3.5 text-gold-500" />
            Turnkey System
          </span>
        </div>

        <h3 className="font-sans text-xl sm:text-2xl font-semibold text-white mt-4">
          {selectedSystem.title}
        </h3>

        <p className="text-base text-slate-200 mt-3 leading-[1.7] max-w-[70ch]">
          {selectedSystem.problemAddressed}
        </p>

        <div className="mt-6 pt-5 border-t border-navy-800">
          <p className="text-xs font-sans font-semibold uppercase tracking-[0.1em] text-gold-500 mb-3">
            Core Operating Layers
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {selectedSystem.layers.slice(0, 4).map((layer) => (
              <div
                key={layer.number}
                className="p-3.5 rounded-sm bg-navy-950 border border-navy-800"
              >
                <span className="text-xs font-sans font-semibold text-gold-500 tabular-nums">
                  Layer {layer.number}
                </span>
                <p className="text-xs font-sans font-medium text-white mt-1 leading-snug">
                  {layer.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-navy-800 flex flex-wrap items-center justify-between gap-4">
          <Link
            href={`/products/${selectedSystem.slug}`}
            className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-navy-950 bg-gold-500 hover:bg-gold-400 px-5 py-2.5 rounded-sm transition-colors"
          >
            Inspect System Blueprint <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/products"
            className="text-xs font-sans font-medium text-slate-200 hover:text-gold-400 transition-colors"
          >
            All Growth Systems →
          </Link>
        </div>
      </div>
    </div>
  );
}
