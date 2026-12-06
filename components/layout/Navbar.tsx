'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight, Zap } from 'lucide-react';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products/sports-os', badge: 'Sports OS' },
  { label: 'Services', href: '/services' },
  { label: 'Sports Technology', href: '/sports-technology' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[#05080f]/90 backdrop-blur-xl transition-all">
      {/* Top thin kinetic accent line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#29b6f6] via-[#ff6d1a] to-[#29b6f6]" />

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-1.5 py-1 transition-transform group-hover:scale-105 group-hover:border-[#29b6f6]/40">
            <Image
              src="/ethertrix-brand-logo.png"
              alt="ETHERTRIX logo"
              width={48}
              height={24}
              className="h-6 w-auto object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-xl font-black tracking-wider text-white group-hover:text-[#29b6f6] transition-colors">
              ETHERTRIX
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Sports Tech &bull; SaaS
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                  isActive ? 'text-[#29b6f6]' : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.badge && <Zap className="h-3.5 w-3.5 text-[#ff6d1a]" />}
                <span>{item.label}</span>
                {item.badge && (
                  <span className="rounded-full bg-[#ff6d1a]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#ff6d1a] border border-[#ff6d1a]/30">
                    {item.badge}
                  </span>
                )}
                {isActive && (
                  <span className="absolute -bottom-[26px] left-0 right-0 h-[2px] bg-[#29b6f6]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="/contact"
            className="group relative inline-flex items-center gap-2 rounded-full bg-[#ff6d1a] px-6 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-[#ff6d1a]/25 hover:bg-[#ff8138] transition-all"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
            aria-expanded={mobileMenuOpen}
          >
            <span className="sr-only">Open navigation menu</span>
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-white/10 bg-[#080f1c] px-6 py-6 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between rounded-lg p-3 text-base font-semibold transition-colors ${
                  isActive ? 'bg-white/10 text-[#29b6f6]' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2">
                  {item.badge && <Zap className="h-4 w-4 text-[#ff6d1a]" />}
                  {item.label}
                </span>
                {item.badge && (
                  <span className="rounded-full bg-[#ff6d1a]/15 px-2.5 py-0.5 text-xs font-bold text-[#ff6d1a] border border-[#ff6d1a]/30">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}

          <div className="pt-4">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#ff6d1a] py-3 text-center text-sm font-bold text-slate-950 hover:bg-[#ff8138] transition-colors"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
