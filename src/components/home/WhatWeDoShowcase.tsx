'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CONSULTING_PRACTICES } from '@/data/content';
import { ArrowRight, Compass, Layers, CheckCircle2 } from 'lucide-react';

export default function WhatWeDoShowcase() {
  const [selectedSlug, setSelectedSlug] = useState<string>(CONSULTING_PRACTICES[0].slug);

  const selectedPractice =
    CONSULTING_PRACTICES.find((p) => p.slug === selectedSlug) ?? CONSULTING_PRACTICES[0];

  return (
    <div className="space-y-10">
      {/* Dual Engine Clean Split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 sm:p-7 bg-white border border-slate-200 border-l-4 border-l-gold-700 rounded-sm flex flex-col justify-between">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-ink">
              <Compass className="w-4 h-4 text-gold-700 shrink-0" />
              <span className="text-xs font-sans font-semibold uppercase tracking-[0.1em] tabular-nums">
                01 / Strategic Advisory
              </span>
            </div>
            <h3 className="font-sans text-xl font-semibold text-ink">
              Consulting Practice
            </h3>
            <p className="text-base font-normal text-muted leading-[1.7] max-w-[70ch]">
              Diagnoses the underlying challenge, determines why it is happening, and defines the capability required before selecting providers.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-slate-200">
            <Link
              href="/what-we-do/consulting"
              className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-ink hover:text-gold-700 transition-colors"
            >
              Explore Consulting Hub <ArrowRight className="w-3.5 h-3.5 text-gold-700" />
            </Link>
          </div>
        </div>

        <div className="p-6 sm:p-7 bg-white border border-slate-200 border-l-4 border-l-gold-700 rounded-sm flex flex-col justify-between">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-ink">
              <Layers className="w-4 h-4 text-gold-700 shrink-0" />
              <span className="text-xs font-sans font-semibold uppercase tracking-[0.1em] tabular-nums">
                02 / Execution Discipline
              </span>
            </div>
            <h3 className="font-sans text-xl font-semibold text-ink">
              Project Management Practice
            </h3>
            <p className="text-base font-normal text-muted leading-[1.7] max-w-[70ch]">
              Provides governance, milestone scheduling, vendor coordination, and execution control across 11 domains and a 6-step lifecycle.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-slate-200">
            <Link
              href="/what-we-do/project-management"
              className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-ink hover:text-gold-700 transition-colors"
            >
              Explore Project Management <ArrowRight className="w-3.5 h-3.5 text-gold-700" />
            </Link>
          </div>
        </div>
      </div>

      {/* Interactive 7 Consulting Practices Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Practice Selector (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-sm divide-y divide-slate-200">
          {CONSULTING_PRACTICES.map((practice) => {
            const isSelected = practice.slug === selectedPractice.slug;
            return (
              <div key={practice.slug} className="flex items-center">
                <button
                  type="button"
                  onClick={() => setSelectedSlug(practice.slug)}
                  onMouseEnter={() => setSelectedSlug(practice.slug)}
                  className={`flex-1 py-3.5 px-4 text-left flex items-center gap-3 transition-colors border-l-4 ${
                    isSelected
                      ? 'border-l-gold-500 bg-pearl text-ink font-semibold'
                      : 'border-l-transparent text-muted hover:text-ink hover:bg-pearl/50'
                  }`}
                >
                  <span className="text-xs font-sans font-semibold text-ink tabular-nums">
                    {practice.number}
                  </span>
                  <span className="text-sm font-sans">{practice.title}</span>
                </button>
                <Link
                  href={`/what-we-do/consulting/${practice.slug}`}
                  aria-label={`Open ${practice.title} practice page`}
                  className="p-3.5 text-muted hover:text-gold-700 transition-colors"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Right Detail Panel (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-sm p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
            <span className="text-xs font-sans font-semibold uppercase tracking-[0.1em] text-ink tabular-nums">
              Practice {selectedPractice.number}
            </span>
            <Link
              href="/what-we-do"
              className="text-xs font-sans font-medium text-muted hover:text-ink transition-colors"
            >
              All Capabilities →
            </Link>
          </div>

          <h4 className="font-sans text-xl sm:text-2xl font-semibold text-ink mt-4">
            {selectedPractice.title}
          </h4>

          <p className="text-base text-muted mt-3 leading-[1.7] max-w-[70ch]">
            {selectedPractice.abstract}
          </p>

          <div className="mt-6 pt-5 border-t border-slate-200">
            <p className="text-xs font-sans font-semibold uppercase tracking-[0.1em] text-ink mb-3">
              Key Focus Areas
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {selectedPractice.specializations.slice(0, 4).map((spec) => (
                <li
                  key={spec.title}
                  className="flex items-start gap-2 text-sm text-muted"
                >
                  <CheckCircle2 className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                  <span>{spec.title}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-200">
            <Link
              href={`/what-we-do/consulting/${selectedPractice.slug}`}
              className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-navy-950 bg-gold-500 hover:bg-gold-400 px-5 py-2.5 rounded-sm transition-colors"
            >
              View Practice Details <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
