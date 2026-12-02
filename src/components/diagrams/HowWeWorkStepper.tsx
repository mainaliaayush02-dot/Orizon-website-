'use client';

import React, { useState } from 'react';
import { HOW_WE_WORK_STEPS } from '@/data/content';
import { CheckCircle2, ChevronRight } from 'lucide-react';

export default function HowWeWorkStepper() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="w-full">
      {/* Step Navigation Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 border-b border-navy-800 pb-4">
        {HOW_WE_WORK_STEPS.map((step, idx) => {
          const isActive = activeStep === idx;
          return (
            <button
              key={step.step}
              onClick={() => setActiveStep(idx)}
              className={`p-3 text-left rounded-md transition-all duration-200 border ${
                isActive
                  ? 'bg-navy-900 border-gold-500 shadow-md'
                  : 'bg-navy-950/60 border-navy-800/80 hover:border-navy-700'
              }`}
            >
              <span className="block font-mono text-xs text-gold-500 font-semibold">
                STEP {step.step}
              </span>
              <span
                className={`block text-xs font-semibold tracking-wider uppercase mt-1 ${
                  isActive ? 'text-white' : 'text-slate-400'
                }`}
              >
                {step.stage}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Stage Content Breakdown */}
      <div className="mt-8 p-6 sm:p-8 rounded-lg bg-navy-900/90 border border-navy-800">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase font-mono font-bold tracking-wider bg-gold-500/10 text-gold-400 border border-gold-500/30">
              METHODOLOGY STAGE 0{activeStep + 1}
            </span>
            <span className="text-xs text-slate-500">Orizon 7-Step Delivery Model</span>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl text-white font-medium">
            {HOW_WE_WORK_STEPS[activeStep].stage}
          </h3>

          <p className="mt-3 text-base text-slate-300 leading-relaxed font-sans">
            {HOW_WE_WORK_STEPS[activeStep].description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 pt-6 border-t border-navy-800">
          {/* Key Inputs */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-gold-500 mb-3 flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-gold-500" />
              Key Inputs & Operational Activities
            </h4>
            <ul className="space-y-2">
              {HOW_WE_WORK_STEPS[activeStep].keyInputs.map((input, i) => (
                <li key={i} className="text-xs sm:text-sm text-slate-300 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500 mt-1.5 shrink-0" />
                  {input}
                </li>
              ))}
            </ul>
          </div>

          {/* Anticipated Deliverables */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-gold-500 mb-3 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-gold-500" />
              Anticipated Deliverables & Outputs
            </h4>
            <ul className="space-y-2">
              {HOW_WE_WORK_STEPS[activeStep].deliverables.map((output, i) => (
                <li key={i} className="text-xs sm:text-sm text-slate-300 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-1.5 shrink-0" />
                  {output}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

