import React from 'react';

export const metadata = {
  title: 'Cookie Policy | Orizon Consulting Group',
  description: 'Orizon Consulting Group cookie and tracking policy.',
  alternates: { canonical: '/cookie-policy' },
};

export default function CookiePolicyPage() {
  return (
    <div className="py-20 lg:py-28 bg-navy-950 text-slate-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="text-xs uppercase font-mono font-bold tracking-widest text-gold-500">
          LEGAL & GOVERNANCE
        </span>
        <h1 className="font-display font-medium text-4xl text-white mt-2 mb-8">
          Cookie Policy
        </h1>
        <div className="space-y-6 text-sm leading-relaxed text-slate-300 font-light">
          <p>
            Orizon Consulting Group uses essential cookies and lightweight analytics to ensure our website functions securely and efficiently.
          </p>
          <h3 className="font-display text-xl text-white pt-4">1. What Are Cookies</h3>
          <p>
            Cookies are small text files placed on your device to remember user preferences, maintain session state, and provide anonymous performance telemetry.
          </p>
          <h3 className="font-display text-xl text-white pt-4">2. Cookies We Use</h3>
          <p>
            We use strictly necessary cookies for security, form submission validation (CSRF mitigation), and navigation caching. We do not use intrusive third-party behavioral advertising cookies.
          </p>
          <h3 className="font-display text-xl text-white pt-4">3. Managing Preferences</h3>
          <p>
            You can configure your browser to block or alert you about these cookies, though some parts of the inquiry gateway may not function properly without essential cookies.
          </p>
        </div>
      </div>
    </div>
  );
}

