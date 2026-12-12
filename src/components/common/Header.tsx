'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, ChevronRight, PhoneCall, ArrowRight } from 'lucide-react';
import { CONSULTING_PRACTICES, PRODUCT_SYSTEMS } from '@/data/content';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [expandedSubmenu, setExpandedSubmenu] = useState<string | null>(null);
  const pathname = usePathname();
  const drawerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Monitor scroll for desktop header elevation
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setExpandedSubmenu(null);
  }, [pathname]);

  // Support direct visual QA / testing via query parameters
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('menu') === 'open') {
        const scrollTarget = parseInt(params.get('scroll') || '0', 10);
        if (scrollTarget > 0) {
          window.scrollTo(0, scrollTarget);
        }
        setMobileMenuOpen(true);
      }
    }
  }, []);

  // Robust Body Scroll-Lock & Escape Key Handling
  useEffect(() => {
    if (mobileMenuOpen) {
      const originalOverflow = document.body.style.overflow;
      const originalPaddingRight = document.body.style.paddingRight;
      const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;

      document.body.style.overflow = 'hidden';
      if (scrollBarWidth > 0) {
        document.body.style.paddingRight = `${scrollBarWidth}px`;
      }

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setMobileMenuOpen(false);
          triggerRef.current?.focus();
        }
      };

      window.addEventListener('keydown', handleKeyDown);

      return () => {
        document.body.style.overflow = originalOverflow;
        document.body.style.paddingRight = originalPaddingRight;
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    {
      name: 'What We Do',
      href: '/what-we-do',
      subLinks: [
        { name: 'Strategic Consulting Overview', href: '/what-we-do/consulting' },
        ...CONSULTING_PRACTICES.map((p) => ({
          name: p.title,
          href: `/what-we-do/consulting/${p.slug}`,
        })),
        { name: 'Project Management Practice', href: '/what-we-do/project-management' },
      ],
    },
    { name: 'Industries & Experience', href: '/industries-experience' },
    {
      name: 'Products',
      href: '/products',
      subLinks: [
        { name: 'All Growth Systems', href: '/products' },
        ...PRODUCT_SYSTEMS.map((s) => ({
          name: s.title,
          href: `/products/${s.slug}`,
        })),
      ],
    },
    { name: 'WHY ORIZON', href: '/why-orizon' },
    { name: 'Our Team & Network', href: '/team-network' },
    { name: 'Contact', href: '/contact' },
  ];

  const toggleSubmenu = (name: string) => {
    setExpandedSubmenu((prev) => (prev === name ? null : name));
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-navy-950/98 backdrop-blur-md border-b border-navy-800 shadow-xl shadow-black/30'
            : 'bg-navy-950 border-b border-navy-800/80'
        }`}
      >
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 h-[72px] sm:h-[80px] flex items-center justify-between">
          {/* Brand Logo & Name */}
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3.5 group shrink min-w-0 mr-2 sm:mr-4 lg:mr-6 xl:mr-8"
            aria-label="Orizon Consulting Group Homepage"
          >
            <div className="relative w-9 h-9 sm:w-12 sm:h-12 rounded-full overflow-hidden border border-gold-500/50 p-0.5 bg-navy-900 shadow-sm transition-transform duration-300 group-hover:scale-105 shrink-0">
              <Image
                src="/images/logo.jpeg"
                alt="Orizon Consulting Group Emblem"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-display font-semibold text-[18px] sm:text-[20px] tracking-[0.08em] text-white group-hover:text-gold-500 transition-colors leading-tight truncate">
                ORIZON
              </span>
              <span className="font-sans text-[8px] sm:text-[9px] uppercase tracking-[0.2em] sm:tracking-[0.24em] text-gold-500 font-medium leading-tight mt-0.5 truncate">
                Consulting Group
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links (>= 1280px) */}
          <nav
            className="hidden xl:flex items-center space-x-1 2xl:space-x-1.5 flex-1 justify-center"
            aria-label="Desktop Navigation"
          >
            {navLinks.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);

              if (item.subLinks) {
                return (
                  <div key={item.name} className="relative group py-6">
                    <Link
                      href={item.href}
                      className={`whitespace-nowrap flex items-center gap-1 text-[12px] 2xl:text-[13px] font-sans font-medium tracking-[0.02em] px-2.5 2xl:px-3 py-1.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-500 rounded-sm ${
                        isActive
                          ? 'text-gold-500 font-semibold'
                          : 'text-slate-200 hover:text-white'
                      }`}
                    >
                      <span>{item.name}</span>
                      <ChevronDown className="w-3 h-3 text-slate-400 group-hover:text-gold-400 transition-transform duration-200 group-hover:rotate-180" />
                    </Link>

                    {/* Dropdown Menu */}
                    <div className="absolute top-[calc(100%-8px)] left-0 w-64 bg-navy-900/98 backdrop-blur-md border border-navy-700/80 rounded-sm shadow-2xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none group-hover:pointer-events-auto">
                      {item.subLinks.map((sub) => (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          className="block px-4 py-2 text-xs text-slate-200 hover:text-gold-400 hover:bg-navy-800/80 transition-colors"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`whitespace-nowrap text-[12px] 2xl:text-[13px] font-sans font-medium tracking-[0.02em] px-2.5 2xl:px-3 py-1.5 transition-colors duration-150 relative focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-500 rounded-sm ${
                    isActive
                      ? 'text-gold-500 font-semibold after:content-[""] after:absolute after:bottom-0 after:left-2.5 after:right-2.5 after:h-[2px] after:bg-gold-500'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden xl:flex items-center shrink-0 ml-4 lg:ml-6">
            <Link
              href="/contact"
              className="whitespace-nowrap inline-flex items-center justify-center h-10 px-5 text-[11px] font-sans font-semibold uppercase tracking-[0.09em] text-navy-950 bg-gold-500 hover:bg-gold-400 border border-gold-400/50 rounded-sm shadow-sm hover:shadow-gold-500/20 active:scale-[0.98] transition-all duration-200"
            >
              Discuss Your Requirement
            </Link>
          </div>

          {/* Mobile / Tablet Menu Trigger (< 1280px) */}
          <div className="flex xl:hidden items-center">
            <button
              ref={triggerRef}
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Navigation Menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-navy-900 border border-navy-700/80 text-slate-200 hover:text-gold-400 hover:border-gold-500/40 transition-colors focus:outline-none focus:ring-1 focus:ring-gold-500"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* =========================================================================
          RECONSTRUCTED MOBILE NAVIGATION DRAWER SYSTEM
          ========================================================================= */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Drawer"
          className="xl:hidden fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop Overlay with Click-to-Close */}
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity duration-300"
            aria-hidden="true"
          />

          {/* Slide-out Drawer Panel */}
          <div
            ref={drawerRef}
            className="relative w-[85vw] sm:w-[380px] max-w-[380px] h-full bg-navy-950 border-l border-navy-800 shadow-2xl flex flex-col z-10 animate-drawer-in ml-auto"
          >
            {/* Top Bar with Brand and Close Button */}
            <div className="h-[72px] px-5 sm:px-6 border-b border-navy-800 flex items-center justify-between bg-navy-950/95 shrink-0">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3"
              >
                <div className="relative w-9 h-9 rounded-full overflow-hidden border border-gold-500/50 p-0.5 bg-navy-900">
                  <Image
                    src="/images/logo.jpeg"
                    alt="Orizon Emblem"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-display font-medium text-base tracking-[0.08em] text-white leading-tight">
                    ORIZON
                  </span>
                  <span className="font-sans text-[8.5px] uppercase tracking-[0.2em] text-gold-400 font-semibold leading-tight">
                    Consulting Group
                  </span>
                </div>
              </Link>

              <button
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close Navigation Menu"
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-navy-900 border border-navy-700 text-slate-200 hover:text-gold-400 hover:border-gold-500/50 transition-colors focus:outline-none focus:ring-1 focus:ring-gold-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Navigation Body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-6 space-y-2">
              <div className="space-y-1">
                {navLinks.map((item, idx) => {
                  const isActive =
                    item.href === '/'
                      ? pathname === '/'
                      : pathname.startsWith(item.href);
                  const isExpanded = expandedSubmenu === item.name;

                  if (item.subLinks) {
                    return (
                      <div
                        key={item.name}
                        className="rounded-sm border border-navy-800/70 bg-navy-900/40 overflow-hidden mb-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <Link
                            href={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`flex-1 py-3 px-3.5 text-sm font-medium tracking-wide transition-colors ${
                              isActive
                                ? 'text-gold-400 font-semibold'
                                : 'text-slate-200 hover:text-white'
                            }`}
                          >
                            <span className="text-[11px] font-sans tabular-nums text-gold-500/80 mr-2">
                              0{idx + 1}.
                            </span>
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleSubmenu(item.name)}
                            aria-expanded={isExpanded}
                            aria-label={`Toggle ${item.name} submenu`}
                            className="p-3 text-slate-400 hover:text-gold-400 transition-colors"
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180 text-gold-400' : ''
                              }`}
                            />
                          </button>
                        </div>

                        {/* Collapsible Submenu Accordion */}
                        {isExpanded && (
                          <div className="bg-navy-950/80 border-t border-navy-800/80 py-2 px-3 space-y-1">
                            {item.subLinks.map((sub) => (
                              <Link
                                key={sub.name}
                                href={sub.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-2 py-2 px-3 text-xs text-slate-300 hover:text-gold-400 hover:bg-navy-900/60 rounded-sm transition-colors"
                              >
                                <ChevronRight className="w-3 h-3 text-gold-500/70 shrink-0" />
                                <span>{sub.name}</span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between py-3 px-3.5 rounded-sm border transition-colors ${
                        isActive
                          ? 'bg-navy-900/80 border-gold-500/40 text-gold-400 font-semibold'
                          : 'border-transparent text-slate-200 hover:bg-navy-900/40 hover:text-white'
                      }`}
                    >
                      <span className="text-sm font-medium tracking-wide">
                        <span className="text-[11px] font-sans tabular-nums text-gold-500/80 mr-2">
                          0{idx + 1}.
                        </span>
                        {item.name}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-gold-400" />
                    </Link>
                  );
                })}
              </div>

              {/* Drawer Bottom CTA and Institutional Coordinates */}
              <div className="pt-6 mt-6 border-t border-navy-800 space-y-4">
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 h-11 text-xs font-sans font-semibold uppercase tracking-[0.09em] text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-sm shadow-md transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Discuss Your Requirement</span>
                </Link>

                <div className="p-3.5 rounded-sm bg-navy-900/60 border border-navy-800 text-center">
                  <p className="text-[11px] font-sans tabular-nums uppercase tracking-widest text-gold-400">
                    Kathmandu Headquarters
                  </p>
                  <p className="text-xs text-slate-300 mt-1">Kathmandu, Nepal</p>
                  <p className="text-[11px] text-slate-400 font-sans tabular-nums mt-0.5">
                    contact@orizonconsultinggroup.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
