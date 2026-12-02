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
          <div className="absolute top-6 left-8 right-8 h-[2px] bg-navy-800 -z-0" />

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
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-mono text-xs font-semibold transition-all duration-300 border ${
                    isActive
                      ? 'bg-gold-500 text-navy-950 border-gold-400 shadow-lg shadow-gold-500/20 scale-110'
                      : isCompleted
                      ? 'bg-navy-800 text-gold-400 border-gold-500/40'
                      : 'bg-navy-900 text-slate-400 border-navy-700 hover:border-gold-500/50'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-4 h-4 text-gold-400" /> : step.number}
                </div>

                {/* Step Title */}
                <span
                  className={`mt-3 text-xs font-semibold tracking-wider uppercase transition-colors ${
                    isActive ? 'text-gold-400' : 'text-slate-400 group-hover:text-slate-200'
                  }`}
                >
                  {step.stage}
                </span>
                <span className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Step Showcase Card */}
        <div className="mt-10 p-8 rounded-lg bg-navy-900/90 border border-navy-700/80 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-gold-500" />
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-mono font-semibold text-gold-500 tracking-wider">
                STAGE {DIAGNOSTIC_STEPS[activeStep].number} — {DIAGNOSTIC_STEPS[activeStep].stage}
              </span>
              <h4 className="font-display text-2xl text-white mt-1">
                {DIAGNOSTIC_STEPS[activeStep].title}
              </h4>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                {DIAGNOSTIC_STEPS[activeStep].description}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                disabled={activeStep === 0}
                onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                className="px-4 py-2 text-xs font-medium uppercase tracking-wider text-slate-300 border border-navy-700 rounded-sm hover:border-gold-500 disabled:opacity-30 disabled:hover:border-navy-700 transition-colors"
              >
                Previous
              </button>
              <button
                disabled={activeStep === DIAGNOSTIC_STEPS.length - 1}
                onClick={() => setActiveStep((prev) => Math.min(DIAGNOSTIC_STEPS.length - 1, prev + 1))}
                className="px-4 py-2 text-xs font-medium uppercase tracking-wider text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm disabled:opacity-30 transition-colors flex items-center gap-1.5"
              >
                Next Stage <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Vertical Progressive Stepper */}
      <div className="lg:hidden space-y-4">
        {DIAGNOSTIC_STEPS.map((step, idx) => (
          <div
            key={step.number}
            className="p-5 rounded-md bg-navy-900 border border-navy-800 flex gap-4 items-start"
          >
            <div className="w-9 h-9 shrink-0 rounded-full bg-navy-800 border border-gold-500/50 flex items-center justify-center font-mono text-xs font-semibold text-gold-400">
              {step.number}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-500">
                  {step.stage}
                </span>
                <span className="text-xs text-slate-400">• {step.title}</span>
              </div>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

