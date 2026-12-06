'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Zap,
  Calendar,
  Users,
  Shield,
  MapPin,
  Clock,
  CreditCard,
  Activity,
  BarChart3,
  CheckCircle2,
  Trophy,
} from 'lucide-react';

const ecosystemNodes = [
  { id: 'events', label: 'Events', icon: Calendar, detail: 'Multi-day, multi-category tournament & race orchestration.' },
  { id: 'participants', label: 'Participants', icon: Users, detail: 'Verified athlete passports, age checks & digital waivers.' },
  { id: 'teams', label: 'Teams', icon: Shield, detail: 'Squad rosters, jersey allocations & coach assignments.' },
  { id: 'venues', label: 'Venues', icon: MapPin, detail: 'Multi-court inventory, turf slots & floodlight scheduling.' },
  { id: 'schedules', label: 'Schedules', icon: Clock, detail: 'Conflict-free fixture engine with rest-interval enforcement.' },
  { id: 'payments', label: 'Payments', icon: CreditCard, detail: 'Automated entry fees, split payouts & instant invoicing.' },
  { id: 'results', label: 'Results', icon: Activity, detail: 'Courtside referee scoring with sub-second live leaderboards.' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, detail: 'Executive reports on court yield, revenue & retention.' },
];

type ConsoleTab = 'nodes' | 'matchday' | 'brackets';

export default function HeroSection() {
  const [activeNode, setActiveNode] = useState<string>('events');
  const [activeTab, setActiveTab] = useState<ConsoleTab>('nodes');

  const currentNode = ecosystemNodes.find((n) => n.id === activeNode) || ecosystemNodes[0];

  return (
    <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 bg-[#05080f]">
      {/* Ambient background glows matching brand <(|)> */}
      <div className="ambient-glow-blue -top-24 left-1/4 opacity-70 pointer-events-none" />
      <div className="ambient-glow-orange top-[220px] -right-24 opacity-60 pointer-events-none" />

      {/* Arena Grid + Subtle Speed Lines */}
      <div className="absolute inset-0 bg-arena-grid opacity-55 pointer-events-none" />
      <div className="absolute inset-0 bg-speed-lines opacity-40 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          
          {/* Left Column: High-Impact Athletic-Tech Editorial */}
          <div className="lg:col-span-7 space-y-7 text-left">
            {/* Kicker Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#29b6f6]/30 bg-[#29b6f6]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#29b6f6]">
              <Zap className="h-3.5 w-3.5 text-[#ff6d1a]" />
              <span>Sports Technology &bull; SaaS Products &bull; Digital Solutions</span>
            </div>

            {/* Display Headline */}
            <div className="space-y-3">
              <h1 className="font-display text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-[3.75rem] leading-[1.06] uppercase">
                Building Technology for the{' '}
                <span className="bg-gradient-to-r from-[#29b6f6] via-sky-300 to-[#ff6d1a] bg-clip-text text-transparent">
                  Future of Sports.
                </span>
              </h1>
              <p className="text-lg font-bold tracking-wide text-[#ff6d1a]">
                Technology That Powers Sports Operations.
              </p>
            </div>

            {/* Supporting Message */}
            <p className="text-base sm:text-lg leading-relaxed text-slate-300 max-w-2xl">
              Ethertrix builds SaaS products and digital solutions that help organizations simplify operations, connect their workflows, and deliver seamless digital experiences across modern sports and enterprise ecosystems.
            </p>

            {/* 3 Core Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <CheckCircle2 className="h-4 w-4 text-[#29b6f6] shrink-0" />
                  <span>Ethertrix Sports OS</span>
                </div>
                <p className="mt-1 text-[11px] text-slate-400">Flagship sports operating platform</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <CheckCircle2 className="h-4 w-4 text-[#ff6d1a] shrink-0" />
                  <span>Custom Engineering</span>
                </div>
                <p className="mt-1 text-[11px] text-slate-400">Idea &rarr; Product &rarr; Deployment</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <CheckCircle2 className="h-4 w-4 text-[#29b6f6] shrink-0" />
                  <span>Connected Workflows</span>
                </div>
                <p className="mt-1 text-[11px] text-slate-400">Zero fragmented spreadsheets</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <Link
                href="/products/sports-os"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#ff6d1a] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-slate-950 shadow-lg shadow-[#ff6d1a]/30 hover:bg-[#ff8138] transition-all"
              >
                <span>Explore Sports OS</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#29b6f6]/40 bg-[#29b6f6]/10 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-[#29b6f6]/20 hover:border-[#29b6f6] transition-all"
              >
                <span>Work With Us</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive Sports OS Command Center */}
          <div className="lg:col-span-5 relative">
            <div className="kinetic-float relative mx-auto w-full max-w-md rounded-2xl border border-[#29b6f6]/25 bg-[#09101f]/95 p-6 shadow-2xl backdrop-blur-xl">
              
              {/* Top Console Bar */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
                <div className="flex items-center gap-2.5">
                  <Image
                    src="/ethertrix-brand-logo.png"
                    alt="Sports OS Core"
                    width={32}
                    height={16}
                    className="h-4 w-auto object-contain"
                  />
                  <span className="text-xs font-bold tracking-wider uppercase text-slate-200">
                    Sports OS Command
                  </span>
                </div>
                <span className="rounded bg-[#ff6d1a]/15 px-2 py-0.5 text-[10px] font-bold text-[#ff6d1a] border border-[#ff6d1a]/30">
                  LIVE SYNC
                </span>
              </div>

              {/* Console Mode Switcher Tabs (Corredo Event-Center style) */}
              <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#05080f] p-1 border border-white/10 mb-5">
                <button
                  type="button"
                  onClick={() => setActiveTab('nodes')}
                  className={`rounded-lg py-1.5 text-[11px] font-bold uppercase tracking-wider transition-all ${
                    activeTab === 'nodes'
                      ? 'bg-[#29b6f6] text-slate-950'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Ecosystem
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('matchday')}
                  className={`rounded-lg py-1.5 text-[11px] font-bold uppercase tracking-wider transition-all ${
                    activeTab === 'matchday'
                      ? 'bg-[#ff6d1a] text-slate-950'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Matchday
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('brackets')}
                  className={`rounded-lg py-1.5 text-[11px] font-bold uppercase tracking-wider transition-all ${
                    activeTab === 'brackets'
                      ? 'bg-[#29b6f6] text-slate-950'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Schedule
                </button>
              </div>

              {activeTab === 'nodes' && (
                <>
                  {/* Central Sports OS Hub */}
                  <div className="relative mb-5 rounded-xl border border-[#ff6d1a]/35 bg-gradient-to-br from-[#131d33] via-[#0b1324] to-[#070b15] p-4 text-center">
                    <span className="inline-block rounded-full bg-[#ff6d1a]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#ff6d1a] uppercase tracking-widest mb-1">
                      CENTRAL OPERATING CORE
                    </span>
                    <h3 className="font-display text-lg font-black tracking-wide text-white">
                      ETHERTRIX SPORTS OS
                    </h3>
                    <p className="mt-1 text-[11px] text-slate-400">
                      8 operational streams unified in one architecture
                    </p>
                  </div>

                  {/* Interactive 8 Nodes */}
                  <div className="grid grid-cols-2 gap-2">
                    {ecosystemNodes.map((node) => {
                      const Icon = node.icon;
                      const isSelected = activeNode === node.id;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => setActiveNode(node.id)}
                          className={`group flex items-center justify-between rounded-lg p-2.5 text-left transition-all ${
                            isSelected
                              ? 'border border-[#29b6f6]/60 bg-[#29b6f6]/15 text-white'
                              : 'border border-white/5 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-white'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                isSelected ? 'text-[#29b6f6]' : 'text-slate-400 group-hover:text-[#ff6d1a]'
                              }`}
                            />
                            <span className="text-xs font-semibold truncate">{node.label}</span>
                          </div>
                          <span
                            className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                              isSelected ? 'bg-[#ff6d1a]' : 'bg-slate-600'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 rounded-lg border border-[#29b6f6]/25 bg-[#060c18] p-3 text-xs">
                    <div className="flex items-center justify-between text-[#29b6f6] font-bold mb-1">
                      <span>{currentNode.label} Module</span>
                      <span className="font-mono text-[10px] text-[#ff6d1a]">ACTIVE</span>
                    </div>
                    <p className="text-[11px] text-slate-300">{currentNode.detail}</p>
                  </div>
                </>
              )}

              {activeTab === 'matchday' && (
                <div className="space-y-3 text-xs font-mono">
                  <div className="rounded-xl border border-[#ff6d1a]/30 bg-[#060c18] p-4 space-y-3">
                    <div className="flex items-center justify-between border-b border-white/10 pb-2 text-slate-400">
                      <span>ARENA COURT 01 &bull; FINALS</span>
                      <span className="text-[#ff6d1a] font-bold">LIVE SCOREBOARD</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-sans font-bold text-white text-sm">Metro Falcons</span>
                      <span className="text-lg font-black text-[#29b6f6]">21</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-sans font-bold text-slate-300 text-sm">Apex Strikers</span>
                      <span className="text-lg font-bold text-slate-400">18</span>
                    </div>
                    <div className="pt-2 border-t border-white/5 text-[11px] text-slate-400">
                      Courtside umpire tablet &rarr; Spectator WebSocket feed
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#060c18] p-3.5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Trophy className="h-4 w-4 text-[#ff6d1a]" />
                      <span className="font-sans font-semibold text-slate-200">Auto-Bracket Progression</span>
                    </div>
                    <span className="text-[#29b6f6]">VERIFIED</span>
                  </div>
                </div>
              )}

              {activeTab === 'brackets' && (
                <div className="space-y-2.5 text-xs font-mono">
                  <div className="rounded-xl border border-[#29b6f6]/30 bg-[#060c18] p-4 space-y-2.5">
                    <div className="flex items-center justify-between border-b border-white/10 pb-2 text-slate-400">
                      <span>CONFLICT-FREE SCHEDULER</span>
                      <span className="text-[#29b6f6]">AUTO-ASSIGNED</span>
                    </div>
                    <div className="rounded-lg bg-white/[0.04] p-2.5 flex justify-between text-slate-200">
                      <span>09:30 &bull; QF-1 (Pitch A)</span>
                      <span className="text-[#ff6d1a]">Umpire #04</span>
                    </div>
                    <div className="rounded-lg bg-white/[0.04] p-2.5 flex justify-between text-slate-200">
                      <span>10:45 &bull; QF-2 (Pitch B)</span>
                      <span className="text-[#29b6f6]">Umpire #07</span>
                    </div>
                    <div className="rounded-lg bg-white/[0.04] p-2.5 flex justify-between text-slate-200">
                      <span>12:00 &bull; SF-1 (Center)</span>
                      <span className="text-[#ff6d1a]">Rest Verified</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                <span>Fastify &bull; PostgreSQL &bull; Flutter</span>
                <span className="text-[#29b6f6] font-mono">Sub-150ms Sync</span>
              </div>
            </div>
          </div>

        </div>

        {/* Corredo-Style Operational Discipline Bar */}
        <div className="mt-16 rounded-2xl border border-white/10 bg-[#0a101d]/90 px-6 py-4 backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-300">
            <span className="text-[#29b6f6]">Events</span>
            <span className="text-slate-600">&bull;</span>
            <span>Tournaments</span>
            <span className="text-slate-600">&bull;</span>
            <span className="text-[#ff6d1a]">Registrations</span>
            <span className="text-slate-600">&bull;</span>
            <span>Fixtures</span>
            <span className="text-slate-600">&bull;</span>
            <span className="text-[#29b6f6]">Venues</span>
            <span className="text-slate-600">&bull;</span>
            <span>Payments</span>
            <span className="text-slate-600">&bull;</span>
            <span className="text-[#ff6d1a]">Live Scores</span>
            <span className="text-slate-600">&bull;</span>
            <span>Analytics</span>
          </div>
        </div>
      </div>
    </section>
  );
}
