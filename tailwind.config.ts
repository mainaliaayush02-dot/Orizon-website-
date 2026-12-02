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
          950: '#060B14', // Midnight Navy (Canvas Base)
          900: '#0A1124', // Prussian Navy (Primary Brand Surface)
          800: '#121F3D', // Deep Sea (Elevated Dark Cards)
          700: '#1E2E55', // Border Slate
          600: '#2A3F70',
        },
        gold: {
          200: '#F4EBD0', // Luminous Glow
          400: '#DFCA8E', // Champagne Gold (Hover & Highlight)
          500: '#C5A059', // Refined Metallic Gold (Primary Accent)
          700: '#8C6D3B', // Antique Bronze (Rules & Borders)
        },
        alabaster: '#FBFBFA', // Primary Editorial Light Canvas
        pearl: '#F3F4F6',     // Soft Light Card Surface
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'serif'],
        sans: ['var(--font-jakarta)', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.12em',
      },
    },
  },
  plugins: [],
};

export default config;

