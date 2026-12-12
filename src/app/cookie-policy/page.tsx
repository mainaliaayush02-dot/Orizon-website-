import React from 'react';

export const metadata = {
  title: 'Cookie Policy | Orizon Consulting Group',
  description: 'Orizon Consulting Group cookie and tracking policy.',
  alternates: { canonical: '/cookie-policy' },
};

export default function CookiePolicyPage() {
  return (
    <div className="flex flex-col w-full bg-white text-ink">
      <section className="py-12 lg:py-16 bg-navy-950 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs uppercase font-sans font-semibold tracking-[0.12em] text-gold-500">
            Legal &amp; Governance
          </span>
          <h1 className="font-display font-semibold text-[36px] md:text-[52px] text-white mt-2">
            Cookie Policy
          </h1>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-base leading-[1.7] text-muted font-normal">
          <p>
            Orizon Consulting Group uses essential cookies and lightweight analytics to ensure our website functions securely and efficiently.
          </p>
          <h2 className="font-sans text-lg font-semibold text-ink pt-2">1. What Are Cookies</h2>
          <p>
            Cookies are small text files placed on your device to remember user preferences, maintain session state, and provide anonymous performance telemetry.
          </p>
          <h2 className="font-sans text-lg font-semibold text-ink pt-2">2. Cookies We Use</h2>
          <p>
            We use strictly necessary cookies for security, form submission validation (CSRF mitigation), and navigation caching. We do not use intrusive third-party behavioral advertising cookies.
          </p>
          <h2 className="font-sans text-lg font-semibold text-ink pt-2">3. Managing Preferences</h2>
          <p>
            You can configure your browser to block or alert you about these cookies, though some parts of the inquiry gateway may not function properly without essential cookies.
          </p>
        </div>
      </section>
    </div>
  );
}
