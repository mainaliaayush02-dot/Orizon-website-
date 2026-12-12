'use client';

import React, { useState } from 'react';
import { DIAGNOSTIC_STEPS } from '@/data/content';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function DiagnosticFlow() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="w-full">
      {/* Desktop Horizontal Stepper */}
      <div className="hidden lg:block">
        <div className="grid grid-cols-7 gap-2 relative">
          {/* Connecting Line */}
          <div className="absolute top-6 left-8 right-8 h-[2px] bg-slate-200 -z-0" />

          {DIAGNOSTIC_STEPS.map((step, idx) => {
            const isActive = activeStep === idx;
            const isCompleted = idx < activeStep;

            return (
              <button
                key={step.number}
                onClick={() => setActiveStep(idx)}
                className="flex flex-col items-center text-center group relative z-10 focus:outline-none"
              >
                {/* Step Marker */}
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-sans tabular-nums text-xs font-semibold transition-all duration-200 border ${
                    isActive
                      ? 'bg-gold-500 text-navy-950 border-gold-700 shadow-sm scale-105'
                      : isCompleted
                      ? 'bg-navy-950 text-gold-500 border-navy-950'
                      : 'bg-white text-ink border-slate-300 group-hover:border-gold-700'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-4 h-4 text-gold-500" /> : step.number}
                </div>

                {/* Step Title */}
                <span
                  className={`mt-3 text-xs font-sans font-semibold tracking-wider uppercase transition-colors ${
                    isActive ? 'text-ink' : 'text-muted group-hover:text-ink'
                  }`}
                >
                  {step.stage}
                </span>
                <span className="text-[11px] font-sans text-muted line-clamp-1 mt-0.5">
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Step Showcase Card */}
        <div className="mt-8 p-6 sm:p-8 rounded-sm bg-pearl border border-slate-200 border-l-4 border-l-gold-700">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-[70ch]">
              <span className="text-xs font-sans tabular-nums font-semibold text-ink uppercase tracking-wider">
                Stage {DIAGNOSTIC_STEPS[activeStep].number} — {DIAGNOSTIC_STEPS[activeStep].stage}
              </span>
              <h3 className="font-sans text-xl sm:text-2xl font-semibold text-ink mt-1">
                {DIAGNOSTIC_STEPS[activeStep].title}
              </h3>
              <p className="text-base font-sans text-muted mt-2 leading-[1.7]">
                {DIAGNOSTIC_STEPS[activeStep].description}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                disabled={activeStep === 0}
                onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                className="px-4 py-2 text-xs font-sans font-semibold uppercase tracking-wider text-ink bg-white border border-slate-300 rounded-sm hover:border-gold-700 disabled:opacity-35 transition-colors"
              >
                Previous
              </button>
              <button
                disabled={activeStep === DIAGNOSTIC_STEPS.length - 1}
                onClick={() => setActiveStep((prev) => Math.min(DIAGNOSTIC_STEPS.length - 1, prev + 1))}
                className="px-4 py-2 text-xs font-sans font-semibold uppercase tracking-wider text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm disabled:opacity-35 transition-colors flex items-center gap-1.5"
              >
                Next Stage <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Vertical Progressive Stepper */}
      <div className="lg:hidden space-y-3">
        {DIAGNOSTIC_STEPS.map((step) => (
          <div
            key={step.number}
            className="p-4 rounded-sm bg-pearl border border-slate-200 flex gap-3.5 items-start"
          >
            <div className="w-9 h-9 shrink-0 rounded-full bg-navy-950 text-gold-500 flex items-center justify-center font-sans tabular-nums text-xs font-semibold">
              {step.number}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-sans font-semibold uppercase tracking-wider text-ink">
                  {step.stage}
                </span>
                <span className="text-xs font-sans text-muted">· {step.title}</span>
              </div>
              <p className="text-sm font-sans text-muted mt-1 leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
