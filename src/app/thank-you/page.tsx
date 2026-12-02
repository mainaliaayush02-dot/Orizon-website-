import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Inquiry Received | Orizon Consulting Group',
  description: 'Thank you for your inquiry. A partner from Orizon Consulting Group will review your requirement.',
};

export default function ThankYouPage() {
  return (
    <div className="min-h-[calc(100vh-72px)] flex items-center justify-center bg-navy-950 py-20 px-4">
      <div className="max-w-xl w-full p-8 sm:p-12 rounded-lg bg-navy-900 border border-gold-500/40 text-center shadow-2xl">
        <div className="w-16 h-16 rounded-full bg-navy-950 border border-gold-500/50 flex items-center justify-center text-gold-400 mx-auto mb-6">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <span className="text-xs uppercase font-mono font-bold tracking-widest text-gold-500">
          CONFIRMATION
        </span>
        <h1 className="font-display font-medium text-3xl sm:text-4xl text-white mt-2">
          Your requirement has been received.
        </h1>
        <p className="text-sm text-slate-300 mt-4 leading-relaxed font-light">
          Thank you for reaching out to Orizon Consulting Group. A practice partner will review your business challenge and contact you within one business day to coordinate the initial confidential diagnostic session.
        </p>

        <div className="mt-8 pt-6 border-t border-navy-800 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center h-11 px-6 text-xs font-semibold uppercase tracking-wider text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm"
          >
            Return to Homepage
          </Link>
          <Link
            href="/why-orizon"
            className="w-full sm:w-auto inline-flex items-center justify-center h-11 px-6 text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white border border-navy-700 rounded-sm"
          >
            Explore WHY ORIZON →
          </Link>
        </div>
      </div>
    </div>
  );
}

