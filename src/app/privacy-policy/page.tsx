import React from 'react';

export const metadata = {
  title: 'Privacy Policy | Orizon Consulting Group',
  description: 'Orizon Consulting Group privacy and data protection policy.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col w-full bg-white text-ink">
      <section className="py-12 lg:py-16 bg-navy-950 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs uppercase font-sans font-semibold tracking-[0.12em] text-gold-500">
            Legal &amp; Governance
          </span>
          <h1 className="font-display font-semibold text-[36px] md:text-[52px] text-white mt-2">
            Privacy Policy
          </h1>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-base leading-[1.7] text-muted font-normal">
          <p>
            Orizon Consulting Group (&ldquo;Orizon&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;) is committed to protecting the confidentiality, integrity, and privacy of all personal and corporate data entrusted to us by clients, partners, and website visitors.
          </p>
          <h2 className="font-sans text-lg font-semibold text-ink pt-2">1. Collection of Information</h2>
          <p>
            We collect information provided directly through our consultation inquiry forms, including full name, executive title, business email, telephone contact, organization name, and description of organizational requirements. This data is utilized solely for responding to inquiries and delivering professional services.
          </p>
          <h2 className="font-sans text-lg font-semibold text-ink pt-2">2. Non-Disclosure &amp; Commercial Confidentiality</h2>
          <p>
            All strategic challenges, commercial metrics, and business descriptions submitted to Orizon are held under strict non-disclosure obligations. We never sell, lease, or monetize client data to third parties.
          </p>
          <h2 className="font-sans text-lg font-semibold text-ink pt-2">3. Data Security &amp; Retention</h2>
          <p>
            We implement industry-standard encryption protocols and secure server architectures to protect data against unauthorized disclosure, interception, or loss. Data is retained only for the duration necessary to satisfy commercial engagements and statutory legal requirements in Nepal.
          </p>
          <h2 className="font-sans text-lg font-semibold text-ink pt-2">4. Inquiries &amp; Data Rights</h2>
          <p>
            For inquiries regarding our data handling practices or to request data removal, contact our governance office at{' '}
            <span className="text-ink font-medium">contact@orizonconsultinggroup.com</span>.
          </p>
        </div>
      </section>
    </div>
  );
}
