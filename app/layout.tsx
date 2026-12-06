import type { Metadata } from 'next';
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ETHERTRIX | Technology That Powers Sports Operations',
  description:
    'A technology company building SaaS products and digital solutions, with a strong focus on the sports technology ecosystem and the flagship Ethertrix Sports OS.',
  keywords: [
    'Ethertrix',
    'Ethertrix Sports OS',
    'Sports Technology',
    'Sports Operations',
    'Tournament Management',
    'Competition Management',
    'Athlete Passports',
    'Courtside Scoring',
    'SaaS Products',
    'Digital Solutions',
    'Chennai Software Engineering',
    'Next.js Fastify PostgreSQL Flutter',
  ],
  authors: [{ name: 'ETHERTRIX', url: 'https://www.ethertrix.com' }],
  metadataBase: new URL('https://www.ethertrix.com'),
  openGraph: {
    title: 'ETHERTRIX | Technology That Powers Sports Operations',
    description:
      'A technology company building products and powering the next generation of sports operations.',
    url: 'https://www.ethertrix.com',
    siteName: 'ETHERTRIX',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${outfit.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#05080f] text-slate-100 antialiased selection:bg-[#ff6d1a]/30 selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
