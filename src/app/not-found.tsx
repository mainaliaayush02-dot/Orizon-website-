import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Page Not Found | Orizon Consulting Group',
};

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-72px)] flex items-center justify-center bg-navy-950 py-20 px-4">
      <div className="max-w-md w-full p-8 rounded-lg bg-navy-900 border border-navy-800 text-center">
        <span className="font-mono text-3xl font-bold text-gold-500">404</span>
        <h1 className="font-display text-2xl text-white mt-2">
          Page not found.
        </h1>
        <p className="text-xs text-slate-400 mt-3 leading-relaxed">
          The requested institutional route does not exist or has been restructured.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center justify-center h-10 px-5 text-xs font-semibold uppercase tracking-wider text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}

