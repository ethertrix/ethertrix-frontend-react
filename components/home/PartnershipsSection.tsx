import Link from 'next/link';
import { ArrowRight, Handshake, Users, ShieldCheck, Zap } from 'lucide-react';

export default function PartnershipsSection() {
  return (
    <section className="relative py-20 lg:py-28 border-t border-white/[0.08] bg-[#070c17]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#29b6f6]/30 bg-[#29b6f6]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#29b6f6]">
            <Handshake className="h-3.5 w-3.5" />
            <span>Ecosystem Collaboration</span>
          </div>
          <h2 className="font-display text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl uppercase">
            Let&apos;s build the{' '}
            <span className="text-brand-gradient">sports technology ecosystem</span> together.
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-slate-300">
            Whether you are a sports federation seeking digital governance, a tournament promoter needing bracket automation, or an arena chain looking to maximize court yield, we want to build with you.
          </p>
        </div>

        {/* Partnership Types Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="arena-card rounded-2xl p-6 lg:p-8 space-y-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#29b6f6]/15 border border-[#29b6f6]/30 text-[#29b6f6]">
              <Users className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Federations &amp; Governing Bodies</h3>
            <p className="text-xs leading-relaxed text-slate-400">
              Partner with us to deploy standardized athlete passports, state affiliation databases, and certified referee ranking systems.
            </p>
          </div>

          <div className="arena-card rounded-2xl p-6 lg:p-8 space-y-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff6d1a]/15 border border-[#ff6d1a]/30 text-[#ff6d1a]">
              <Zap className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Tournament &amp; Event Directors</h3>
            <p className="text-xs leading-relaxed text-slate-400">
              Transform your draws and matchday management with automated conflict-free scheduling and real-time referee consoles.
            </p>
          </div>

          <div className="arena-card rounded-2xl p-6 lg:p-8 space-y-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#29b6f6]/15 border border-[#29b6f6]/30 text-[#29b6f6]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Sports Facilities &amp; Academies</h3>
            <p className="text-xs leading-relaxed text-slate-400">
              Adopt connected turf booking, coaching batch management, and automated student attendance across multiple venues.
            </p>
          </div>
        </div>

        {/* CTAs */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact?intent=partner"
            className="group inline-flex items-center gap-2 rounded-full bg-[#ff6d1a] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-[#ff8138] transition-all"
          >
            <span>Become a Partner</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-[#29b6f6]/40 bg-[#29b6f6]/10 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#29b6f6]/20 transition-all"
          >
            <span>Talk to Ethertrix</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
