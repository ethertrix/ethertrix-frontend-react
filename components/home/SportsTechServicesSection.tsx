import Link from 'next/link';
import {
  Calendar,
  Trophy,
  UserCheck,
  Activity,
  Sliders,
  Users,
  MapPin,
  BarChart3,
  ArrowRight,
} from 'lucide-react';

const sportsServices = [
  {
    title: 'Event Technology',
    icon: Calendar,
    tag: 'Infrastructure',
    description: 'On-ground and cloud software deployments integrating race-timing systems, digital display boards, and fast QR registration booths.',
  },
  {
    title: 'Tournament Management',
    icon: Trophy,
    tag: 'Draw Algorithms',
    description: 'Custom bracket generators for single/double elimination and round-robin leagues with real-time seed placements and tie-breakers.',
  },
  {
    title: 'Registration Systems',
    icon: UserCheck,
    tag: 'High-Throughput',
    description: 'Custom entry portals engineered to withstand thousands of concurrent registrations with zero duplicate bib allocations.',
  },
  {
    title: 'Competition Management',
    icon: Activity,
    tag: 'Match Operations',
    description: 'Matchday tablets for umpires, point scoring, dispute tracking, disciplinary yellow/red cards, and official digital match reports.',
  },
  {
    title: 'Sports Operations Technology',
    icon: Sliders,
    tag: 'Field Logistics',
    description: 'Operational backends coordinating multi-pitch logistics, equipment inventories, volunteer shifts, and official travel per diems.',
  },
  {
    title: 'Participant Management',
    icon: Users,
    tag: 'Athlete Passports',
    description: 'Centralized athlete databases with verified credentials, biometric registration, age validation, and historical tournament stats.',
  },
  {
    title: 'Venue Technology',
    icon: MapPin,
    tag: 'Facility Operations',
    description: 'Turf and arena management systems handling hourly slots, membership packages, floodlight scheduling, and conflict-free booking.',
  },
  {
    title: 'Sports Data & Analytics',
    icon: BarChart3,
    tag: 'Performance Insights',
    description: 'Live WebSocket score broadcasting, player statistical leaderboards, and executive attendance/revenue analytics.',
  },
];

export default function SportsTechServicesSection() {
  return (
    <section id="sports-services" className="relative py-20 lg:py-28 border-t border-white/[0.08] bg-[#070c17]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#ff6d1a]">
            Domain Expertise
          </span>
          <h2 className="font-display text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl uppercase">
            Technology for the{' '}
            <span className="text-brand-gradient">sports ecosystem.</span>
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-slate-300">
            Ethertrix combines deep software engineering expertise with an understanding of sports operational realities. We help sports organizations replace paper-heavy chaos with connected digital workflows.
          </p>
        </div>

        {/* 8 Cards Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sportsServices.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="arena-card group rounded-2xl p-6 hover:-translate-y-1 hover:border-[#ff6d1a]/40"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ff6d1a]/15 border border-[#ff6d1a]/30 text-[#ff6d1a] group-hover:bg-[#ff6d1a]/25 transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                    {service.tag}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-[#ff6d1a] transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Section CTA */}
        <div className="mt-14 text-center">
          <Link
            href="/sports-technology"
            className="group inline-flex items-center gap-2.5 rounded-full border border-[#ff6d1a]/40 bg-[#ff6d1a]/15 px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-[#ff6d1a] hover:text-slate-950 transition-all"
          >
            <span>Explore Sports Solutions</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

      </div>
    </section>
  );
}
