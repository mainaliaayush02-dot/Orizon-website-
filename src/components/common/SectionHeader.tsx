import React from 'react';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  lightCanvas?: boolean;
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  lightCanvas = false,
}: SectionHeaderProps) {
  const isCentered = align === 'center';

  return (
    <div className={`mb-8 md:mb-10 ${isCentered ? 'text-center max-w-[70ch] mx-auto' : 'max-w-[70ch]'}`}>
      {eyebrow && (
        <div className={`flex items-center gap-2.5 mb-2.5 ${isCentered ? 'justify-center' : ''}`}>
          <span className={`w-6 h-[2px] ${lightCanvas ? 'bg-gold-700' : 'bg-gold-500'}`} />
          <span
            className={`text-xs font-sans uppercase tracking-[0.12em] font-semibold ${
              lightCanvas ? 'text-ink' : 'text-gold-500'
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}
      <h2
        className={`font-sans font-medium uppercase text-[18px] md:text-[24px] leading-[1.3] tracking-[0.1em] ${
          lightCanvas ? 'text-ink' : 'text-gold-500'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-base leading-[1.7] font-sans font-normal ${
            lightCanvas ? 'text-muted' : 'text-slate-300'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
