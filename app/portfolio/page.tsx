import type { Metadata } from 'next';
import Link from 'next/link';
import { Zap, ArrowRight } from 'lucide-react';
import PortfolioSection from '@/components/home/PortfolioSection';

export const metadata: Metadata = {
  title: 'Portfolio & Client Solutions | Ethertrix',
  description:
    'Explore production systems engineered by Ethertrix: Ethertrix Sports OS, Intelligent Match Making Applications, Enterprise Fleet & Transit Operations, and On-Demand Legal Tech.',
};

export default function PortfolioPage() {
  return (
    <div className="py-16 lg:py-24 bg-[#05080f] text-white relative overflow-hidden">
      <div className="ambient-glow-blue -top-20 left-1/4 opacity-45 pointer-events-none" />
      <div className="ambient-glow-orange top-40 right-10 opacity-30 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#29b6f6]/35 bg-[#29b6f6]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#29b6f6]">
            <Zap className="h-3.5 w-3.5 text-[#ff6d1a]" />
            <span>Portfolio &amp; Work</span>
          </div>
          <h1 className="font-display text-4xl font-black tracking-tight sm:text-6xl uppercase">
            Software Built for{' '}
            <span className="text-brand-gradient">Real-World Operations.</span>
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed">
            We turn complex operational bottlenecks into mission-critical Web, Mobile, and Cloud platforms. Discover our proprietary products and client systems across sports technology, logistics, social discovery, and legal compliance.
          </p>
        </div>

        {/* Portfolio Section Component */}
        <PortfolioSection />

        {/* Consultation Callout */}
        <div className="rounded-3xl border border-[#29b6f6]/30 bg-[#09101f] p-8 lg:p-12 text-center max-w-4xl mx-auto space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-black text-white uppercase">
            Have a Specific Platform to Build?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Discuss your requirements directly with our technical leadership. We deliver production-grade software with absolute certainty.
          </p>
          <div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#ff6d1a] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-[#ff8138] transition-all shadow-lg shadow-[#ff6d1a]/25"
            >
              <span>Schedule Architecture Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
