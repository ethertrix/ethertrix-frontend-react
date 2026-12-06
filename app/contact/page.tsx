import type { Metadata } from 'next';
import ContactSection from '@/components/home/ContactSection';
import { Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Ethertrix | Initiate a Project or Sports OS Demo',
  description:
    'Contact Ethertrix: discuss sports technology, request an Ethertrix Sports OS demonstration, or partner on custom SaaS and operations platforms.',
};

export default function ContactPage() {
  return (
    <div className="py-16 lg:py-24 bg-[#05080f] text-white relative overflow-hidden">
      <div className="ambient-glow-blue -top-20 left-1/4 opacity-45 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#ff6d1a]/35 bg-[#ff6d1a]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ff6d1a]">
            <Zap className="h-3.5 w-3.5" />
            <span>Direct Access to Technical Leadership</span>
          </div>
          <h1 className="font-display text-4xl font-black tracking-tight sm:text-6xl uppercase">
            Let&apos;s Build the{' '}
            <span className="text-brand-gradient">Future of Sports Operations.</span>
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed">
            Whether you run a sports tournament, manage a multi-court facility, or need custom enterprise software engineered from scratch, we want to hear from you.
          </p>
        </div>

        {/* Contact Form & Channels */}
        <ContactSection />
      </div>
    </div>
  );
}
