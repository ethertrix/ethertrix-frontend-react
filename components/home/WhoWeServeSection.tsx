import {
  Building2,
  Award,
  Shield,
  GraduationCap,
  Trophy,
  Flame,
  Zap,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';

const targetAudiences = [
  {
    title: 'Sports Organizations',
    description: 'Governing and regional administrative bodies seeking digital consolidation across member entities.',
    icon: Building2,
    badge: 'Governance',
  },
  {
    title: 'Sports Federations',
    description: 'National and state federations requiring centralized athlete databases, ranking points, and sanctioned event workflows.',
    icon: Award,
    badge: 'Sanctioning',
  },
  {
    title: 'Clubs',
    description: 'Competitive member clubs managing squads, rosters, kit numbers, coach allocations, and facility schedules.',
    icon: Shield,
    badge: 'Squad Operations',
  },
  {
    title: 'Academies',
    description: 'Training academies tracking student batches, daily attendance, physical assessments, and recurring tuition fees.',
    icon: GraduationCap,
    badge: 'Student Lifecycle',
  },
  {
    title: 'Tournament Organizers',
    description: 'Commercial tournament promoters generating automated brackets, live courtside scoring, and entry ticketing.',
    icon: Trophy,
    badge: 'Bracket Engines',
  },
  {
    title: 'Leagues',
    description: 'Multi-week franchise competitions requiring dynamic point tables, disciplinary records, and official match reports.',
    icon: Flame,
    badge: 'Franchise Fixtures',
  },
  {
    title: 'Sports Event Companies',
    description: 'Agencies delivering end-to-end race and corporate sports experiences requiring fast, verified mass registrations.',
    icon: Zap,
    badge: 'Mass Events',
  },
  {
    title: 'Sports Facilities',
    description: 'Turf and arena operators optimizing hourly venue yield, multi-court floodlight scheduling, and memberships.',
    icon: MapPin,
    badge: 'Venue Yield',
  },
];

export default function WhoWeServeSection() {
  return (
    <section className="relative py-20 lg:py-28 border-t border-white/[0.08] bg-[#070c17]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#ff6d1a]">
            Stakeholders &amp; Operators
          </span>
          <h2 className="font-display text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl uppercase">
            Built for the people who{' '}
            <span className="text-brand-gradient">run sports.</span>
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-slate-300">
            From grassroots academies to state federations and arena operators, our technology eliminates operational chaos and gives leaders total control.
          </p>
        </div>

        {/* 8 Distinct Audience Cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {targetAudiences.map((audience, idx) => {
            const Icon = audience.icon;
            const num = String(idx + 1).padStart(2, '0');
            return (
              <div
                key={audience.title}
                className="arena-card group relative rounded-2xl p-6 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#29b6f6]/10 border border-[#29b6f6]/25 text-[#29b6f6] group-hover:bg-[#ff6d1a]/15 group-hover:border-[#ff6d1a]/35 group-hover:text-[#ff6d1a] transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-500 group-hover:text-[#ff6d1a] transition-colors">
                    {num}
                  </span>
                </div>
                <span className="inline-block rounded bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-[#29b6f6] mb-2">
                  {audience.badge}
                </span>
                <h3 className="text-base font-bold text-white group-hover:text-[#29b6f6] transition-colors">
                  {audience.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {audience.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 rounded-2xl border border-[#29b6f6]/25 bg-[#091122] p-6 lg:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-lg font-bold text-white">
              Running a tournament, league, or sports facility?
            </h4>
            <p className="text-sm text-slate-300 mt-1">
              Talk with our product team to see how Ethertrix can streamline your operational workflows.
            </p>
          </div>
          <Link
            href="/contact"
            className="group shrink-0 inline-flex items-center gap-2 rounded-full bg-[#ff6d1a] px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-[#ff8138] transition-all"
          >
            <span>Consult With Us</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

      </div>
    </section>
  );
}
