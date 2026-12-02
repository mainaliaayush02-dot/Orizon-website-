import React from 'react';
import Link from 'next/link';
import SectionHeader from '@/components/common/SectionHeader';
import { TEAM_MEMBERS, INSTITUTIONAL_PARTNERS } from '@/data/content';
import { Shield, Users, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Our Team & Network | Orizon Consulting Group',
  description: 'Built around a core consulting and project management team supported by a wider specialist and institutional partner ecosystem.',
  alternates: { canonical: '/team-network' },
};

export default function TeamNetworkPage() {
  return (
    <div className="flex flex-col w-full bg-navy-950">
      {/* HERO */}
      <section className="py-20 lg:py-28 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.16em] font-semibold text-gold-500">
              Leadership & Specialist Ecosystem
            </span>
            <h1 className="font-display font-medium text-4xl sm:text-6xl text-white tracking-tight mt-2">
              Our Team & Network.
            </h1>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed font-light">
              Orizon is built around a core consulting and project management team supported by a wider specialist and partner ecosystem. The objective is not to build every capability internally; it is to assemble the exact capability required around every client challenge.
            </p>
          </div>
        </div>
      </section>

      {/* CORE TEAM */}
      <section className="py-24 bg-navy-900 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Core Practice Leadership"
            title="Built around a core team."
            subtitle="The multidisciplinary professionals leading client diagnostic engagements, strategy formulation, and project management."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="p-8 rounded-lg bg-navy-950 border border-navy-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-16 h-16 rounded-full bg-navy-900 border border-gold-500/50 flex items-center justify-center font-display text-2xl text-gold-400">
                      {member.name.charAt(0)}
                    </div>
                    {member.credentials && (
                      <span className="px-2.5 py-1 text-xs font-mono rounded bg-navy-900 border border-navy-700 text-gold-400">
                        {member.credentials}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-2xl text-white mt-4">{member.name}</h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-500 mt-1">
                    {member.designation}
                  </p>
                  <p className="text-sm text-slate-300 mt-4 leading-relaxed font-light">
                    {member.bio}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-navy-800">
                  <span className="text-[10px] uppercase font-semibold text-slate-500 block mb-2">
                    Focus Areas:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {member.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="px-2.5 py-0.5 rounded text-[11px] bg-navy-900 text-slate-300 border border-navy-800"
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

      {/* INSTITUTIONAL PARTNERS */}
      <section className="py-24 bg-navy-950 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Specialist Capabilities"
            title="Institutional partner network."
            subtitle="Orizon combines its core team with specialized external partner organizations according to project requirements."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {INSTITUTIONAL_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="p-6 rounded-lg bg-navy-900 border border-navy-800 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded bg-navy-950 border border-navy-700 flex items-center justify-center text-gold-500 mb-4">
                    <Shield className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] uppercase font-mono text-gold-400 font-bold block mb-1">
                    {partner.partnerType}
                  </span>
                  <h4 className="font-display text-xl text-white mt-1">{partner.name}</h4>
                  <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                    {partner.capabilitySummary}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-navy-800 text-[10px] font-mono text-slate-500">
                  TERRITORY: {partner.territory}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE BUILD PROJECT TEAMS */}
      <section className="py-20 bg-navy-900 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest font-semibold text-gold-500 block mb-2">
              Assembly Model
            </span>
            <h2 className="font-display text-3xl text-white">How we build project teams.</h2>
            <div className="space-y-4 text-sm text-slate-300 leading-relaxed font-light mt-4">
              <p>
                Traditional consulting firms staff projects with whoever happens to be on the internal bench. This incentivizes selling hours rather than assembling the right expertise.
              </p>
              <p>
                Orizon assigns a dedicated core engagement lead who directs the project and coordinates specialized domain experts from our extended network—including senior AI technologists, creative producers, corporate attorneys, chartered accountants, and sector specialists.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-navy-950 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h3 className="font-display text-3xl text-white">
            Engage with our leadership and specialist network.
          </h3>
          <p className="text-sm text-slate-400 mt-2">
            Schedule an initial requirement discussion for your organization.
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-12 px-7 text-xs font-semibold uppercase tracking-wider text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm"
            >
              Discuss Your Requirement
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

