
import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Montserrat } from 'next/font/google';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['500', '600', '700'],
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.orizonconsultinggroup.com'),

  // Google Search Console Verification
  verification: {
    google: 'sjEM_4JSJoViM2XHFyWx55-D5pb_VSbxc6QfT7A2IYg',
  },

  title: 'Orizon Consulting Group | Expanding Organizational Horizon',
  description:
    'Multidisciplinary business consulting and project management firm in Kathmandu, Nepal. The right solution before the right provider.',
  keywords: [
    'Business Consulting',
    'Project Management',
    'Kathmandu Nepal',
    'Strategy',
    'Orizon Consulting Group',
    'Growth Systems',
  ],
  openGraph: {
    title: 'Orizon Consulting Group | Expanding Organizational Horizon',
    description:
      'The right solution before the right provider. Multidisciplinary business consulting and project management institution.',
    url: 'https://www.orizonconsultinggroup.com',
    siteName: 'Orizon Consulting Group',
    images: [
      {
        url: '/images/logo.jpeg',
        width: 1200,
        height: 630,
        alt: 'Orizon Consulting Group Emblem',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${montserrat.variable}`}>
      <body className="bg-white text-ink font-sans antialiased flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow pt-[72px] sm:pt-[80px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
