import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#05080f] px-6 py-24 text-center">
      <div className="max-w-lg space-y-6">
        <div className="inline-flex items-center gap-3">
          <Image
            src="/ethertrix-brand-logo.png"
            alt="ETHERTRIX logo"
            width={48}
            height={24}
            className="h-7 w-auto object-contain"
          />
          <span className="font-display text-2xl font-black tracking-wider text-white">ETHERTRIX</span>
        </div>
        <div className="font-mono text-6xl font-black text-[#ff6d1a]">404</div>
        <h1 className="font-display text-3xl font-black text-white uppercase">
          Page Not Found
        </h1>
        <p className="text-sm text-slate-400">
          The page you requested could not be found. Return to the Ethertrix homepage or explore Ethertrix Sports OS.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#ff6d1a] px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-[#ff8138] transition-all"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/products/sports-os"
            className="inline-flex items-center gap-2 rounded-full border border-[#29b6f6]/40 bg-[#29b6f6]/10 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#29b6f6]/20 transition-all"
          >
            <span>Explore Sports OS</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
