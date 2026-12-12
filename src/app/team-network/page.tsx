import React from 'react';
import Link from 'next/link';
import SectionHeader from '@/components/common/SectionHeader';
import { TEAM_MEMBERS, INSTITUTIONAL_PARTNERS } from '@/data/content';
import { Shield } from 'lucide-react';

export const metadata = {
  title: 'Our Team & Network | Orizon Consulting Group',
  description:
    'Built around a core consulting and project management team supported by a wider specialist and institutional partner ecosystem.',
  alternates: { canonical: '/team-network' },
};

export default function TeamNetworkPage() {
  return (
    <div className="flex flex-col w-full bg-white text-ink">
      {/* HERO (MIDNIGHT #0E1624) */}
      <section className="py-12 lg:py-16 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-[70ch]">
            <span className="text-xs font-sans uppercase tracking-[0.12em] font-semibold text-gold-500">
              Leadership &amp; Specialist Ecosystem
            </span>
            <h1 className="font-display font-semibold text-[36px] md:text-[56px] text-white tracking-[0.02em] leading-[1.15] mt-2">
              Our Team &amp; Network.
            </h1>
            <p className="mt-4 text-base text-slate-200 leading-[1.7] font-normal">
              Orizon combines a dedicated core leadership and project management team with an extended network of specialist institutional partners assembled around each client requirement.
            </p>
          </div>
        </div>
      </section>

      {/* CORE TEAM (WHITE #FFFFFF) */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Core Practice Leadership"
            title="Built Around a Core Team"
            subtitle="Professionals leading client diagnostics, strategy formulation, and project execution governance."
            lightCanvas
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="p-6 sm:p-7 rounded-sm bg-pearl border border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-14 h-14 rounded-full bg-navy-950 border border-gold-500 flex items-center justify-center font-display font-semibold text-2xl text-gold-500">
                      {member.name.charAt(0)}
                    </div>
                    {member.credentials && (
                      <span className="px-2.5 py-1 text-xs font-sans tabular-nums rounded-sm bg-white border border-slate-200 text-ink font-medium">
                        {member.credentials}
                      </span>
                    )}
                  </div>
                  <h3 className="font-sans text-xl font-semibold text-ink mt-4">{member.name}</h3>
                  <p className="text-xs font-sans font-semibold uppercase tracking-[0.08em] text-muted mt-1">
                    {member.designation}
                  </p>
                  <p className="text-sm text-muted mt-3 leading-[1.7] font-normal">
                    {member.bio}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200">
                  <span className="text-xs font-sans uppercase font-semibold text-ink block mb-2">
                    Focus Areas
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {member.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="px-2.5 py-1 rounded-sm text-xs font-sans bg-white text-ink border border-slate-200"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTITUTIONAL PARTNERS (WARM SURFACE #F8F6F2) */}
      <section className="py-14 sm:py-16 bg-pearl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Specialist Capabilities"
            title="Institutional Partner Network"
            subtitle="Specialized external organizations integrated seamlessly according to client requirement."
            lightCanvas
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {INSTITUTIONAL_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="p-6 rounded-sm bg-white border border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded-sm bg-pearl border border-slate-200 flex items-center justify-center text-gold-700 mb-3.5">
                    <Shield className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-sans tabular-nums uppercase tracking-[0.08em] text-muted font-semibold block mb-1">
                    {partner.partnerType}
                  </span>
                  <h3 className="font-sans text-lg font-semibold text-ink">{partner.name}</h3>
                  <p className="text-sm text-muted mt-2.5 leading-[1.6]">
                    {partner.capabilitySummary}
                  </p>
                </div>
                <div className="mt-5 pt-3.5 border-t border-slate-200 text-xs font-sans tabular-nums text-muted">
                  Territory: {partner.territory}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE BUILD PROJECT TEAMS (WHITE #FFFFFF) */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Assembly Model"
            title="How We Build Project Teams"
            lightCanvas
          />
          <div className="space-y-4 text-base text-muted leading-[1.7] max-w-[70ch]">
            <p>
              Traditional consulting firms staff projects with whoever happens to be on the internal bench—incentivizing billable hours rather than matching the exact expertise required.
            </p>
            <p>
              Orizon assigns a dedicated core engagement lead who directs the project and coordinates specialized domain experts from our extended network, including senior technologists, creative producers, attorneys, chartered accountants, and sector specialists.
            </p>
          </div>
        </div>
      </section>

      {/* CTA (MIDNIGHT #0E1624) */}
      <section className="py-14 sm:py-16 bg-navy-950 text-white text-center border-b border-navy-800">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-display font-semibold text-[30px] md:text-[42px] text-white leading-[1.15]">
            Engage with our leadership and specialist network.
          </h2>
          <p className="text-base text-slate-200 mt-3 max-w-[70ch] mx-auto leading-[1.7]">
            Schedule an initial requirement discussion for your organization.
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-11 px-7 text-xs font-sans font-semibold uppercase tracking-[0.08em] text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm transition-colors"
            >
              Discuss Your Requirement
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
