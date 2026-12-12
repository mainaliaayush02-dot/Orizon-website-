import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Page Not Found | Orizon Consulting Group',
};

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-pearl py-16 px-4 text-ink">
      <div className="max-w-md w-full p-8 rounded-sm bg-white border border-slate-200 border-t-4 border-t-gold-700 text-center">
        <span className="font-sans tabular-nums text-3xl font-semibold text-ink">404</span>
        <h1 className="font-display font-semibold text-2xl sm:text-3xl text-ink mt-2">
          Page not found.
        </h1>
        <p className="text-sm text-muted mt-3 leading-[1.6]">
          The requested page does not exist or has been relocated.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center justify-center h-10 px-5 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm transition-colors"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
