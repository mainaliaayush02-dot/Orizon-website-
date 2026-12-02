import React from 'react';

export const metadata = {
  title: 'Terms & Conditions | Orizon Consulting Group',
  description: 'Terms and conditions governing the use of Orizon Consulting Group web platform.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <div className="py-20 lg:py-28 bg-navy-950 text-slate-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="text-xs uppercase font-mono font-bold tracking-widest text-gold-500">
          LEGAL & GOVERNANCE
        </span>
        <h1 className="font-display font-medium text-4xl text-white mt-2 mb-8">
          Terms & Conditions
        </h1>
        <div className="space-y-6 text-sm leading-relaxed text-slate-300 font-light">
          <p>
            Welcome to the Orizon Consulting Group website (`www.orizonconsultinggroup.com`). By accessing or using this website, you agree to comply with and be bound by the following terms and conditions.
          </p>
          <h3 className="font-display text-xl text-white pt-4">1. Intellectual Property</h3>
          <p>
            All content, brand trademarks, methodologies (including the 7-step HOW WE WORK model, Diagnostic Sequence, and Growth System architectures), graphics, and website code are the exclusive intellectual property of Orizon Consulting Group. Unauthorized reproduction, modification, or distribution is strictly prohibited.
          </p>
          <h3 className="font-display text-xl text-white pt-4">2. Nature of Advisory Content</h3>
          <p>
            The information presented on this website is for general informational and educational purposes regarding business consulting and project management. It does not constitute formal corporate legal, tax, or financial advisory until an official master services agreement is executed.
          </p>
          <h3 className="font-display text-xl text-white pt-4">3. Governing Law</h3>
          <p>
            These terms are governed by and construed in accordance with the laws of Nepal. Any disputes arising out of the use of this website shall be subject to the exclusive jurisdiction of the courts of Kathmandu, Nepal.
          </p>
        </div>
      </div>
    </div>
  );
}

