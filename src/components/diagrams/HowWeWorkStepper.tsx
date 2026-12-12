'use client';

import React, { useState } from 'react';
import { HOW_WE_WORK_STEPS } from '@/data/content';
import { CheckCircle2, ChevronRight } from 'lucide-react';

export default function HowWeWorkStepper() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="w-full">
      {/* Step Navigation Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 pb-4">
        {HOW_WE_WORK_STEPS.map((step, idx) => {
          const isActive = activeStep === idx;
          return (
            <button
              key={step.step}
              onClick={() => setActiveStep(idx)}
              className={`p-3 text-left rounded-sm transition-colors border ${
                isActive
                  ? 'bg-navy-950 text-white border-navy-950'
                  : 'bg-white text-ink border-slate-200 hover:border-gold-700'
              }`}
            >
              <span
                className={`block font-sans tabular-nums text-xs font-semibold ${
                  isActive ? 'text-gold-500' : 'text-muted'
                }`}
              >
                Step {step.step}
              </span>
              <span
                className={`block text-xs font-sans font-semibold tracking-wider uppercase mt-1 ${
                  isActive ? 'text-white' : 'text-ink'
                }`}
              >
                {step.stage}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Stage Content Breakdown */}
      <div className="mt-4 p-6 sm:p-8 rounded-sm bg-white border border-slate-200 border-t-4 border-t-gold-700">
        <div className="max-w-[70ch]">
          <div className="flex flex-wrap items-center gap-2.5 mb-2">
            <span className="px-2.5 py-0.5 rounded-sm text-xs font-sans tabular-nums uppercase font-semibold tracking-wider bg-navy-950 text-gold-500">
              Stage 0{activeStep + 1}
            </span>
            <span className="text-xs font-sans text-muted">Orizon 7-Step Delivery Model</span>
          </div>

          <h3 className="font-sans text-xl sm:text-2xl text-ink font-semibold mt-2">
            {HOW_WE_WORK_STEPS[activeStep].stage}
          </h3>

          <p className="mt-2.5 text-base text-muted leading-[1.7] font-sans">
            {HOW_WE_WORK_STEPS[activeStep].description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 pt-6 border-t border-slate-200">
          {/* Key Inputs */}
          <div>
            <h4 className="text-xs font-sans font-semibold uppercase tracking-[0.1em] text-ink mb-3 flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-gold-700" />
              Key Inputs &amp; Activities
            </h4>
            <ul className="space-y-2">
              {HOW_WE_WORK_STEPS[activeStep].keyInputs.map((input, i) => (
                <li key={i} className="text-sm text-muted flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-700 mt-2 shrink-0" />
                  <span>{input}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Anticipated Deliverables */}
          <div>
            <h4 className="text-xs font-sans font-semibold uppercase tracking-[0.1em] text-ink mb-3 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-gold-700" />
              Expected Deliverables
            </h4>
            <ul className="space-y-2">
              {HOW_WE_WORK_STEPS[activeStep].deliverables.map((output, i) => (
                <li key={i} className="text-sm text-muted flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-700 mt-2 shrink-0" />
                  <span>{output}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
