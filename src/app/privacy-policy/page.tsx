import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy | Orizon Consulting Group',
  description: 'Orizon Consulting Group privacy and data protection policy.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-20 lg:py-28 bg-navy-950 text-slate-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="text-xs uppercase font-mono font-bold tracking-widest text-gold-500">
          LEGAL & GOVERNANCE
        </span>
        <h1 className="font-display font-medium text-4xl text-white mt-2 mb-8">
          Privacy Policy
        </h1>
        <div className="space-y-6 text-sm leading-relaxed text-slate-300 font-light">
          <p>
            Orizon Consulting Group (&ldquo;Orizon&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;) is committed to protecting the confidentiality, integrity, and privacy of all personal and corporate data entrusted to us by clients, partners, and website visitors.
          </p>
          <h3 className="font-display text-xl text-white pt-4">1. Collection of Information</h3>
          <p>
            We collect information provided directly through our consultation inquiry forms, including full name, executive title, business email, telephone contact, organization name, and description of organizational requirements. This data is utilized solely for responding to inquiries and delivering professional services.
          </p>
          <h3 className="font-display text-xl text-white pt-4">2. Non-Disclosure & Commercial Confidentiality</h3>
          <p>
            All strategic challenges, commercial metrics, and business descriptions submitted to Orizon are held under strict non-disclosure obligations. We never sell, lease, or monetize client data to third parties.
          </p>
          <h3 className="font-display text-xl text-white pt-4">3. Data Security & Retention</h3>
          <p>
            We implement industry-standard encryption protocols and secure server architectures to protect data against unauthorized disclosure, interception, or loss. Data is retained only for the duration necessary to satisfy commercial engagements and statutory legal requirements in Nepal.
          </p>
          <h3 className="font-display text-xl text-white pt-4">4. Inquiries & Data Rights</h3>
          <p>
            For inquiries regarding our data handling practices or to request data removal, contact our governance office at{' '}
            <span className="text-gold-400 font-mono">contact@orizonconsultinggroup.com</span>.
          </p>
        </div>
      </div>
    </div>
  );
}

