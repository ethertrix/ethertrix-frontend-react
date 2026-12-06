import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Code, HeartHandshake, Lightbulb } from 'lucide-react';

export default function FounderStorySection() {
  return (
    <section className="relative py-20 lg:py-28 border-t border-white/[0.08] bg-[#05080f]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#0e172c] via-[#09101f] to-[#05080f] p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Narrative */}
            <div className="lg:col-span-8 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#ff6d1a]/30 bg-[#ff6d1a]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ff6d1a]">
                <Lightbulb className="h-3.5 w-3.5" />
                <span>Founder &amp; Company Perspective</span>
              </div>

              <h2 className="font-display text-3xl font-black tracking-tight text-white sm:text-4xl uppercase">
                Engineering + Software +{' '}
                <span className="text-brand-gradient">Entrepreneurship</span>
              </h2>

              <p className="text-base sm:text-lg leading-relaxed text-slate-300">
                Ethertrix was founded on a singular conviction: operational friction should never constrain organizational growth. Having witnessed tournament directors handling physical paper brackets in pouring rain, fleet dispatchers reconciling spreadsheets past midnight, and advocates juggling disconnected legal files, our engineering leadership built Ethertrix to replace fragmented point-tools with unified, high-integrity digital systems.
              </p>

              <p className="text-sm leading-relaxed text-slate-400">
                We are proud to build from Chennai, India, combining deep software craftsmanship with real-world empathy for the administrators, organizers, and athletes who make operations work every single day.
              </p>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#ff6d1a] px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-[#ff8138] transition-all"
                >
                  <span>Meet Ethertrix</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Right Visual Card */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-[#29b6f6]/25 bg-[#060b16] p-6 space-y-4">
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <Image
                    src="/ethertrix-brand-logo.png"
                    alt="ETHERTRIX"
                    width={40}
                    height={20}
                    className="h-6 w-auto object-contain"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-white">Ethertrix Engineering</h3>
                    <span className="text-[11px] text-[#29b6f6]">Chennai &bull; Global Ecosystem</span>
                  </div>
                </div>

                <div className="space-y-3 text-xs text-slate-400">
                  <div className="flex items-center gap-2 text-slate-200">
                    <Code className="h-4 w-4 text-[#29b6f6] shrink-0" />
                    <span>Engineered from First Principles</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-200">
                    <HeartHandshake className="h-4 w-4 text-[#ff6d1a] shrink-0" />
                    <span>Real-world Operational Empathy</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-200">
                    <Lightbulb className="h-4 w-4 text-[#29b6f6] shrink-0" />
                    <span>Purposeful Digital Workflows</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/5 text-[11px] text-[#ff6d1a] font-mono">
                  &ldquo;A technology company building products and powering the next generation of sports operations.&rdquo;
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
