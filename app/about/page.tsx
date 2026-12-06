import type { Metadata } from 'next';
import Link from 'next/link';
import { Zap, ArrowRight, Cpu, Trophy } from 'lucide-react';
import { fallbackCompanyProfile } from '@/lib/fallback-data';

export const metadata: Metadata = {
  title: 'About Ethertrix | Technology That Powers Sports Operations',
  description:
    'Ethertrix is a technology company building SaaS products and digital solutions, with a strong focus on the sports technology ecosystem.',
};

export default function AboutPage() {
  const company = fallbackCompanyProfile;

  return (
    <div className="py-16 lg:py-24 bg-[#05080f] text-white relative overflow-hidden">
      <div className="ambient-glow-blue -top-20 right-1/4 opacity-45 pointer-events-none" />
      <div className="ambient-glow-orange top-1/2 left-10 opacity-30 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-24">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#29b6f6]/35 bg-[#29b6f6]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#29b6f6]">
            <Zap className="h-3.5 w-3.5 text-[#ff6d1a]" />
            <span>About Ethertrix</span>
          </div>

          <h1 className="font-display text-4xl font-black tracking-tight sm:text-6xl uppercase">
            Technology That Powers{' '}
            <span className="text-brand-gradient">Sports Operations.</span>
          </h1>

          <p className="text-xl font-bold text-[#ff6d1a]">
            &ldquo;A technology company building products and powering the next generation of sports operations.&rdquo;
          </p>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Ethertrix is more than a software development agency. We operate at the intersection of modern software engineering and operations digitization—building scalable in-house SaaS products while helping ambitious organizations engineer custom digital platforms from concept to global scale.
          </p>
        </div>

        {/* Two Connected Operational Areas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="arena-card rounded-3xl p-8 lg:p-10 space-y-4 border-l-4 border-l-[#ff6d1a]">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-[#ff6d1a]/15 border border-[#ff6d1a]/30 flex items-center justify-center text-[#ff6d1a]">
                <Trophy className="h-5 w-5" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#ff6d1a]">
                Area 01 &bull; Products
              </span>
            </div>
            <h2 className="font-display text-2xl font-bold text-white">
              Scalable SaaS Products
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Building proprietary SaaS products, headlined by the <strong className="text-white">Ethertrix Sports Operating System</strong>—our unified platform connecting events, competitions, registrations, courtside referee scoring, athlete passports, and venue management.
            </p>
            <div className="pt-2">
              <Link href="/products/sports-os" className="text-xs font-bold uppercase tracking-wider text-[#ff6d1a] hover:text-[#ff8138] inline-flex items-center gap-1">
                <span>Explore Sports OS</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="arena-card rounded-3xl p-8 lg:p-10 space-y-4 border-l-4 border-l-[#29b6f6]">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-[#29b6f6]/15 border border-[#29b6f6]/30 flex items-center justify-center text-[#29b6f6]">
                <Cpu className="h-5 w-5" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#29b6f6]">
                Area 02 &bull; Services
              </span>
            </div>
            <h2 className="font-display text-2xl font-bold text-white">
              Technology &amp; Sports Services
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Helping organizations build, digitize, and manage technology-driven business and sports operations. We accompany our partners from initial idea &rarr; product &rarr; deployment &rarr; ongoing technology support.
            </p>
            <div className="pt-2">
              <Link href="/services" className="text-xs font-bold uppercase tracking-wider text-[#29b6f6] hover:text-sky-300 inline-flex items-center gap-1">
                <span>Explore Services</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Founder & Company Story */}
        <div id="founder-story" className="rounded-3xl border border-white/10 bg-[#09101f] p-8 lg:p-14 space-y-6">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#ff6d1a]">
              Origins &amp; Values
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-white uppercase">
              Engineering + Software + Entrepreneurship
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {company.founderStory.bio}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-white/10">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-[#ff6d1a]">01</span>
              <h3 className="text-base font-bold text-white">Headquartered in Chennai</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Operating out of Chennai, Tamil Nadu, India, with an engineering team passionate about both athletic operations and high-availability code.
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-[#29b6f6]">02</span>
              <h3 className="text-base font-bold text-white">Direct Technical Engagement</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                No salespeople or middle layers. Clients and partners work directly with our engineering leadership from day one.
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-[#ff6d1a]">03</span>
              <h3 className="text-base font-bold text-white">Capital Efficiency &amp; Integrity</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                We believe in genuine operational utility and zero data loss over exaggerated metrics or vanity valuations.
              </p>
            </div>
          </div>
        </div>

        {/* 5-Step Journey */}
        <div className="space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#29b6f6]">
              Our Lifecycle
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white mt-2 uppercase">
              Discover &rarr; Design &rarr; Build &rarr; Deploy &rarr; Scale
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
            {company.journeySteps.map((step) => (
              <div key={step.step} className="arena-card rounded-xl p-5 space-y-2">
                <span className="text-xs font-mono font-bold text-[#ff6d1a]">{step.step}</span>
                <h3 className="text-base font-bold text-white">{step.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="rounded-3xl border border-[#29b6f6]/30 bg-[#09101f] p-8 lg:p-12 text-center max-w-4xl mx-auto space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-black text-white uppercase">
            Ready to Build With Ethertrix?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Whether you need a dedicated sports platform or an enterprise software system, let&apos;s start a conversation today.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#ff6d1a] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-[#ff8138] transition-all shadow-lg shadow-[#ff6d1a]/25"
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
