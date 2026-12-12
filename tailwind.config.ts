import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#0E1624', // Brand Midnight (Dark Backgrounds & Body Text)
          900: '#152033', // Elevated Midnight Card Surface
          800: '#22314B', // Subtle Midnight Border
          700: '#2F4263', // Secondary Slate Border
          600: '#3D547C',
        },
        gold: {
          200: '#FEF0CC', // Soft Luminance
          400: '#FCDB93', // Highlight Gold (Glows & Hover Highlights)
          500: '#EEB763', // Orizon Gold (Primary Accent & Dark Headings/Buttons)
          700: '#B07932', // Deep Bronze (Hover, Thin Dividers, Icons, Accents)
        },
        alabaster: '#FFFFFF', // Brand White Page Background
        pearl: '#F8F6F2',     // Brand Warm Light Surface (Callouts & Soft Cards)
        ink: '#0E1624',       // Midnight Text on Light
        muted: '#475569',     // Muted Supporting Text on Light
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'serif'],
        sans: ['var(--font-montserrat)', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.1em',
      },
    },
  },
  plugins: [],
};

export default config;
