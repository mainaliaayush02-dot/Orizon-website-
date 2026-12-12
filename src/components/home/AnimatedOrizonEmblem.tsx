'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export default function AnimatedOrizonEmblem() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Respect reduced-motion preference immediately
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 shrink-0 rounded-full overflow-hidden bg-navy-950 border border-gold-500/35 shadow-2xl shadow-black/50 select-none ${
        active ? 'orizon-reveal-active' : ''
      }`}
      aria-label="Official Orizon Consulting Group Brand Crest"
    >
      {/* Step 1: Deep midnight navy circular canvas */}
      <div className="orizon-reveal-stage absolute inset-0 rounded-full bg-navy-950" />

      {/* Step 2: Subtle golden dawn light emerging from horizon center */}
      <div
        className="orizon-reveal-glow absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(252, 219, 147, 0.44) 0%, rgba(238, 183, 99, 0.16) 38%, transparent 70%)',
        }}
      />

      {/* Step 3a: Outer upper ring, sun & horizon arc */}
      <div
        className="orizon-reveal-horizon absolute inset-0"
        style={{ clipPath: 'inset(0% 0% 56% 0%)' }}
      >
        <Image
          src="/images/logo.jpeg"
          alt=""
          fill
          sizes="(max-width: 640px) 192px, (max-width: 1024px) 224px, 256px"
          className="object-cover"
          aria-hidden="true"
        />
      </div>

      {/* Step 3b: Outer lower circular ring completion */}
      <div
        className="orizon-reveal-horizon absolute inset-0"
        style={{ clipPath: 'inset(72% 0% 0% 0%)' }}
      >
        <Image
          src="/images/logo.jpeg"
          alt=""
          fill
          sizes="(max-width: 640px) 192px, (max-width: 1024px) 224px, 256px"
          className="object-cover"
          aria-hidden="true"
        />
      </div>

      {/* Step 4: Official ORIZON wordmark */}
      <div
        className="orizon-reveal-wordmark absolute inset-0"
        style={{ clipPath: 'inset(44% 0% 43% 0%)' }}
      >
        <Image
          src="/images/logo.jpeg"
          alt=""
          fill
          sizes="(max-width: 640px) 192px, (max-width: 1024px) 224px, 256px"
          className="object-cover"
          aria-hidden="true"
        />
      </div>

      {/* Step 5: CONSULTING GROUP & Expanding Organizational Horizon tagline */}
      <div
        className="orizon-reveal-tagline absolute inset-0"
        style={{ clipPath: 'inset(57% 0% 28% 0%)' }}
      >
        <Image
          src="/images/logo.jpeg"
          alt=""
          fill
          sizes="(max-width: 640px) 192px, (max-width: 1024px) 224px, 256px"
          className="object-cover"
          aria-hidden="true"
        />
      </div>

      {/* Step 6: Completed crisp original logo asset remains permanently visible */}
      <div className="orizon-reveal-final absolute inset-0">
        <Image
          src="/images/logo.jpeg"
          alt="Orizon Consulting Group — Expanding Organizational Horizon"
          fill
          sizes="(max-width: 640px) 192px, (max-width: 1024px) 224px, 256px"
          className="object-cover"
          priority
        />
      </div>

      {/* Static fallback when JavaScript is disabled */}
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/logo.jpeg"
          alt="Orizon Consulting Group — Expanding Organizational Horizon"
          className="w-full h-full object-cover"
        />
      </noscript>
    </div>
  );
}
