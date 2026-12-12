import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-navy-800 text-slate-200 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-navy-800/80">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border border-gold-500/50 p-0.5 bg-navy-900">
                <Image
                  src="/images/logo.jpeg"
                  alt="Orizon Consulting Group"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-semibold text-xl tracking-[0.08em] text-white">
                  ORIZON
                </span>
                <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-gold-500 font-medium -mt-0.5">
                  Consulting Group
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-300 max-w-sm leading-[1.7]">
              Multidisciplinary business consulting and project management firm helping organizations solve complex challenges, build capability, and turn strategic ambition into measurable execution.
            </p>
            <div className="pt-2">
              <p className="text-xs uppercase tracking-[0.1em] text-gold-500 font-semibold">
                Primary Positioning
              </p>
              <p className="text-sm font-sans text-white mt-1">
                &ldquo;The right solution before the right provider.&rdquo;
              </p>
            </div>
          </div>

          {/* Core Functions */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-gold-400">
              What We Do
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/what-we-do/consulting" className="hover:text-gold-400 transition-colors">
                  Strategic Consulting
                </Link>
              </li>
              <li>
                <Link href="/what-we-do/project-management" className="hover:text-gold-400 transition-colors">
                  Project Management
                </Link>
              </li>
              <li>
                <Link href="/why-orizon" className="hover:text-gold-400 transition-colors">
                  WHY ORIZON Philosophy
                </Link>
              </li>
              <li>
                <Link href="/why-orizon#how-we-work" className="hover:text-gold-400 transition-colors">
                  7-Step Methodology
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-gold-400 transition-colors">
                  Products &amp; Growth Systems
                </Link>
              </li>
            </ul>
          </div>

          {/* Sector Experience */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-gold-400">
              Sector Experience
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/industries-experience" className="hover:text-gold-400 transition-colors">
                  All 15 Industry Sectors
                </Link>
              </li>
              <li>
                <Link href="/industries/healthcare" className="hover:text-gold-400 transition-colors">
                  Healthcare &amp; Medical
                </Link>
              </li>
              <li>
                <Link href="/industries/hospitality-hotels" className="hover:text-gold-400 transition-colors">
                  Hospitality &amp; Resorts
                </Link>
              </li>
              <li>
                <Link href="/industries/sports" className="hover:text-gold-400 transition-colors">
                  Sports &amp; Franchises
                </Link>
              </li>
              <li>
                <Link href="/industries/technology-digital" className="hover:text-gold-400 transition-colors">
                  Technology &amp; Digital
                </Link>
              </li>
            </ul>
          </div>

          {/* Office & Contact */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-gold-400">
              Kathmandu Office
            </h4>
            <div className="space-y-2 text-sm text-slate-300">
              <p className="font-medium text-white">Kathmandu, Nepal</p>
              <p className="text-xs text-slate-400">Centrally Located Corporate Advisory</p>
              <p className="pt-2 text-gold-400 font-sans tabular-nums text-xs">contact@orizonconsultinggroup.com</p>
              <div className="pt-3">
                <Link
                  href="/contact"
                  className="inline-block px-4 py-2 text-xs font-semibold uppercase tracking-wider text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm transition-all duration-200 shadow-sm"
                >
                  Initiate Consultation →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4 text-center md:text-left">
          <p className="max-w-md break-words">© {new Date().getFullYear()} Orizon Consulting Group. All rights reserved. Kathmandu, Nepal.</p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            <Link href="/privacy-policy" className="hover:text-gold-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-gold-400 transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/cookie-policy" className="hover:text-gold-400 transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
