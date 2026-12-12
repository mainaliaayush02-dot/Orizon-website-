import React from 'react';

export const metadata = {
  title: 'Terms & Conditions | Orizon Consulting Group',
  description: 'Terms and conditions governing the use of Orizon Consulting Group web platform.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <div className="flex flex-col w-full bg-white text-ink">
      <section className="py-12 lg:py-16 bg-navy-950 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs uppercase font-sans font-semibold tracking-[0.12em] text-gold-500">
            Legal &amp; Governance
          </span>
          <h1 className="font-display font-semibold text-[36px] md:text-[52px] text-white mt-2">
            Terms &amp; Conditions
          </h1>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-base leading-[1.7] text-muted font-normal">
          <p>
            Welcome to the Orizon Consulting Group website (www.orizonconsultinggroup.com). By accessing or using this website, you agree to comply with and be bound by the following terms and conditions.
          </p>
          <h2 className="font-sans text-lg font-semibold text-ink pt-2">1. Intellectual Property</h2>
          <p>
            All content, brand trademarks, methodologies (including the 7-step HOW WE WORK model, Diagnostic Sequence, and Growth System architectures), graphics, and website code are the exclusive intellectual property of Orizon Consulting Group. Unauthorized reproduction, modification, or distribution is strictly prohibited.
          </p>
          <h2 className="font-sans text-lg font-semibold text-ink pt-2">2. Nature of Advisory Content</h2>
          <p>
            The information presented on this website is for general informational and educational purposes regarding business consulting and project management. It does not constitute formal corporate legal, tax, or financial advisory until an official master services agreement is executed.
          </p>
          <h2 className="font-sans text-lg font-semibold text-ink pt-2">3. Governing Law</h2>
          <p>
            These terms are governed by and construed in accordance with the laws of Nepal. Any disputes arising out of the use of this website shall be subject to the exclusive jurisdiction of the courts of Kathmandu, Nepal.
          </p>
        </div>
      </section>
    </div>
  );
}
