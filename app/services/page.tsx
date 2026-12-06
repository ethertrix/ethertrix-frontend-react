import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Globe,
  Smartphone,
  Layers,
  Database,
  Cloud,
  CreditCard,
  Workflow,
  Cpu,
  Calendar,
  Trophy,
  UserCheck,
  Activity,
  Sliders,
  Users,
  MapPin,
  BarChart3,
  ArrowRight,
  Zap,
} from 'lucide-react';
import { fallbackServicesData } from '@/lib/fallback-data';

export const metadata: Metadata = {
  title: 'Technology & Sports Services | Ethertrix',
  description:
    'From ideas to production-ready technology: Web & Mobile Application Development, SaaS Engineering, Custom Platforms, and Specialized Sports Operations Systems.',
};

const engagementSteps = [
  { step: '01', title: 'Idea & Discovery', desc: 'Understanding operational bottlenecks, data rules, user roles, and compliance constraints.' },
  { step: '02', title: 'Product Architecture', desc: 'Designing normalized schemas, intuitive UX workflows, and decoupled API interfaces.' },
  { step: '03', title: 'Full-Stack Engineering', desc: 'Developing with Next.js, Fastify, PostgreSQL, and Flutter with strict type safety.' },
  { step: '04', title: 'Hardened Deployment', desc: 'Setting up Docker containers, reverse proxies, payment gateways, and automated CI/CD.' },
  { step: '05', title: 'Ongoing Support', desc: 'Providing active telemetry monitoring, database index tuning, and continuous capability updates.' },
];

export default function ServicesPage() {
  const [techServicesCategory, sportsServicesCategory] = fallbackServicesData;

  const getTechIcon = (title: string) => {
    switch (title) {
      case 'Web Application Development':
        return <Globe className="h-6 w-6 text-[#29b6f6]" />;
      case 'Mobile Application Development':
        return <Smartphone className="h-6 w-6 text-[#ff6d1a]" />;
      case 'SaaS Product Development':
        return <Layers className="h-6 w-6 text-[#29b6f6]" />;
      case 'Custom Software Development':
        return <Cpu className="h-6 w-6 text-[#ff6d1a]" />;
      case 'API & Backend Development':
        return <Database className="h-6 w-6 text-[#29b6f6]" />;
      case 'Cloud & Deployment Solutions':
        return <Cloud className="h-6 w-6 text-[#29b6f6]" />;
      case 'Payment & Third-Party Integrations':
        return <CreditCard className="h-6 w-6 text-[#ff6d1a]" />;
      default:
        return <Workflow className="h-6 w-6 text-[#29b6f6]" />;
    }
  };

  const getSportsIcon = (title: string) => {
    switch (title) {
      case 'Sports Event Technology':
        return <Calendar className="h-6 w-6 text-[#ff6d1a]" />;
      case 'Tournament Management Solutions':
        return <Trophy className="h-6 w-6 text-[#ff6d1a]" />;
      case 'Event Registration Systems':
        return <UserCheck className="h-6 w-6 text-[#29b6f6]" />;
      case 'Competition Management':
        return <Activity className="h-6 w-6 text-[#ff6d1a]" />;
      case 'Sports Operations Technology':
        return <Sliders className="h-6 w-6 text-[#29b6f6]" />;
      case 'Sports Organization Digitization':
        return <Users className="h-6 w-6 text-[#29b6f6]" />;
      case 'Sports Data & Analytics':
        return <BarChart3 className="h-6 w-6 text-[#ff6d1a]" />;
      default:
        return <MapPin className="h-6 w-6 text-[#ff6d1a]" />;
    }
  };

  return (
    <div className="py-16 lg:py-24 bg-[#05080f] text-white relative overflow-hidden">
      <div className="ambient-glow-blue -top-20 left-1/4 opacity-45 pointer-events-none" />
      <div className="ambient-glow-orange top-1/3 right-10 opacity-30 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-24">
        
        {/* Main Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#29b6f6]/35 bg-[#29b6f6]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#29b6f6]">
            <Zap className="h-3.5 w-3.5 text-[#ff6d1a]" />
            <span>Enterprise &amp; Sports Capabilities</span>
          </div>
          <h1 className="font-display text-4xl font-black tracking-tight sm:text-6xl uppercase">
            Technology &amp;{' '}
            <span className="text-brand-gradient">Sports Management Services.</span>
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed">
            Ethertrix works with organizations from initial idea &rarr; product &rarr; deployment &rarr; ongoing technology support, engineering robust full-stack platforms and sports management systems.
          </p>
        </div>

        {/* Section 1: Technology Services */}
        <div id="tech-services" className="space-y-10">
          <div className="border-b border-white/10 pb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#29b6f6]">
              Pillar 01 &bull; General Technology
            </span>
            <h2 className="font-display text-3xl font-black text-white mt-2 uppercase">
              Technology Services
            </h2>
            <p className="text-slate-300 text-sm mt-1 max-w-2xl">
              From ideas to production-ready technology: full-stack web, native cross-platform mobile apps, multi-tenant SaaS, and cloud backends.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {techServicesCategory.services.map((service) => (
              <div
                key={service.title}
                className="arena-card rounded-2xl p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 border border-white/10">
                    {getTechIcon(service.title)}
                  </div>
                  {service.tag && (
                    <span className="rounded bg-white/5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#29b6f6]">
                      {service.tag}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-white">{service.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Sports Technology & Management Services */}
        <div id="sports-services" className="space-y-10">
          <div className="border-b border-white/10 pb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#ff6d1a]">
              Pillar 02 &bull; Sports Ecosystem
            </span>
            <h2 className="font-display text-3xl font-black text-white mt-2 uppercase">
              Sports Technology &amp; Management Services
            </h2>
            <p className="text-slate-300 text-sm mt-1 max-w-2xl">
              Technology for the sports ecosystem: event software, bracket algorithms, digital athlete passports, courtside score synchronization, and arena yield tools.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sportsServicesCategory.services.map((service) => (
              <div
                key={service.title}
                className="arena-card rounded-2xl p-6 space-y-4 hover:border-[#ff6d1a]/40"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ff6d1a]/15 border border-[#ff6d1a]/30">
                    {getSportsIcon(service.title)}
                  </div>
                  {service.tag && (
                    <span className="rounded bg-white/5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#ff6d1a]">
                      {service.tag}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-white">{service.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Engagement Model */}
        <div className="rounded-3xl border border-white/10 bg-[#09101f] p-8 lg:p-12 space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#29b6f6]">
              Engagement Model
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white mt-2 uppercase">
              How We Work With Organizations
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              From idea &rarr; product &rarr; deployment &rarr; ongoing technology support.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
            {engagementSteps.map((step) => (
              <div key={step.step} className="rounded-xl border border-white/5 bg-white/[0.03] p-4 space-y-2">
                <span className="text-xs font-mono font-bold text-[#ff6d1a]">{step.step}</span>
                <h3 className="text-sm font-bold text-white">{step.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action Banner */}
        <div className="rounded-3xl border border-[#29b6f6]/30 bg-gradient-to-r from-[#0d1629] to-[#070c17] p-8 lg:p-12 text-center max-w-4xl mx-auto space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-black text-white uppercase">
            Have a Technology or Sports Operations Project?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Discuss your technical requirements with our engineering team. Email{' '}
            <a href="mailto:info@ethertrix.com" className="text-[#29b6f6] font-semibold hover:underline">
              info@ethertrix.com
            </a>{' '}
            or message us on WhatsApp at{' '}
            <a href="https://wa.me/919600718345" target="_blank" rel="noopener noreferrer" className="text-[#ff6d1a] font-semibold hover:underline">
              +91 9600718345
            </a>.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#ff6d1a] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-[#ff8138] transition-all shadow-lg shadow-[#ff6d1a]/25"
            >
              <span>Build With Ethertrix</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/919600718345"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#29b6f6]/40 bg-[#29b6f6]/10 px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#29b6f6]/20 transition-all"
            >
              <span>WhatsApp +91 9600718345</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
