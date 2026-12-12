import React from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'Inquiry Received | Orizon Consulting Group',
  description:
    'Thank you for your inquiry. A partner from Orizon Consulting Group will review your requirement.',
};

export default function ThankYouPage() {
  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-pearl py-16 px-4 text-ink">
      <div className="max-w-xl w-full p-8 sm:p-10 rounded-sm bg-white border border-slate-200 border-t-4 border-t-gold-700 text-center">
        <div className="w-14 h-14 rounded-full bg-navy-950 flex items-center justify-center text-gold-500 mx-auto mb-5">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <span className="text-xs uppercase font-sans font-semibold tracking-[0.12em] text-muted">
          Confirmation
        </span>
        <h1 className="font-display font-semibold text-3xl sm:text-4xl text-ink mt-2">
          Your requirement has been received.
        </h1>
        <p className="text-base text-muted mt-4 leading-[1.7] font-normal">
          Thank you for contacting Orizon Consulting Group. A practice partner will review your requirement and respond within one business day to schedule an initial confidential diagnostic consultation.
        </p>

        <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center h-11 px-6 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm transition-colors"
          >
            Return to Homepage
          </Link>
          <Link
            href="/why-orizon"
            className="w-full sm:w-auto inline-flex items-center justify-center h-11 px-6 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-ink border border-slate-300 hover:border-gold-700 rounded-sm transition-colors"
          >
            Explore WHY ORIZON →
          </Link>
        </div>
      </div>
    </div>
  );
}
