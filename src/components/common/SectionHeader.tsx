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
    <div className={`mb-10 md:mb-14 ${isCentered ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'}`}>
      {eyebrow && (
        <div className={`flex items-center gap-2.5 mb-3.5 ${isCentered ? 'justify-center' : ''}`}>
          <span className="w-4 h-[1.5px] bg-gold-500" />
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.18em] font-semibold text-gold-400">
            {eyebrow}
          </span>
        </div>
      )}
      <h2
        className={`font-display font-medium text-3xl sm:text-4xl md:text-5xl leading-[1.16] tracking-tight ${
          lightCanvas ? 'text-slate-900' : 'text-slate-100'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            lightCanvas ? 'text-slate-700' : 'text-slate-300'
          } font-sans font-normal`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
