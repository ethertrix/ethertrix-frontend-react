import { Search, Compass, Code2, Rocket, TrendingUp, Layers, Cpu } from 'lucide-react';

const journeySteps = [
  {
    step: '01',
    title: 'Discover',
    icon: Search,
    description: 'We analyze operational bottlenecks, fragmented tools, and communication friction across your field, staff, and users.',
  },
  {
    step: '02',
    title: 'Design',
    icon: Compass,
    description: 'We architect intuitive workflows, normalize complex operational data schemas, and design streamlined, accessible interfaces.',
  },
  {
    step: '03',
    title: 'Build',
    icon: Code2,
    description: 'We engineer robust, type-safe full-stack systems and cross-platform mobile apps built for high reliability and zero data loss.',
  },
  {
    step: '04',
    title: 'Deploy',
    icon: Rocket,
    description: 'We implement hardened cloud infrastructure, zero-downtime release pipelines, payment gateways, and operator training.',
  },
  {
    step: '05',
    title: 'Scale',
    icon: TrendingUp,
    description: 'We support your digital expansion with telemetry monitoring, performance tuning, and long-term technical evolution.',
  },
];

export default function IntroductionSection() {
  return (
    <section className="relative py-20 lg:py-28 border-y border-white/[0.08] bg-[#070c17]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#29b6f6]/30 bg-[#29b6f6]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#29b6f6]">
            <Layers className="h-3.5 w-3.5" />
            <span>Operational Unification</span>
          </div>
          <h2 className="font-display text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl uppercase">
            We build technology that{' '}
            <span className="text-brand-gradient">connects operations.</span>
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-slate-300">
            Modern organizations often use multiple disconnected tools to manage their daily operations—spreadsheets for schedules, paper forms for registration, fragmented chats for coordination, and siloed payment links. Ethertrix brings these disconnected workflows together into unified, cohesive digital platforms.
          </p>
        </div>

        {/* Two Pillars Grid: Products & Services */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="arena-card rounded-2xl p-8 border-l-4 border-l-[#ff6d1a]">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ff6d1a]/15 border border-[#ff6d1a]/30 text-[#ff6d1a]">
                <Cpu className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#ff6d1a]">Pillar 01</span>
                <h3 className="text-xl font-bold text-white">SaaS Products</h3>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Building scalable, multi-tenant SaaS products designed to solve deep domain problems, headlined by the <strong className="text-white">Ethertrix Sports Operating System</strong>—our centralized platform for modern sports management.
            </p>
          </div>

          <div className="arena-card rounded-2xl p-8 border-l-4 border-l-[#29b6f6]">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#29b6f6]/15 border border-[#29b6f6]/30 text-[#29b6f6]">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#29b6f6]">Pillar 02</span>
                <h3 className="text-xl font-bold text-white">Technology &amp; Sports Services</h3>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Partnering with sports organizations and ambitious businesses to engineer custom digital platforms, mobile apps, and backend systems from initial concept to global enterprise deployment.
            </p>
          </div>
        </div>

        {/* The 5-Step Visual Journey */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Our Product &amp; Engineering Journey
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold text-white">
              Discover &rarr; Design &rarr; Build &rarr; Deploy &rarr; Scale
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {journeySteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.step}
                  className="arena-card relative rounded-xl p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono font-bold text-[#ff6d1a]">{step.step}</span>
                    <Icon className="h-4 w-4 text-[#29b6f6]" />
                  </div>
                  <h4 className="text-base font-bold text-white mb-2">{step.title}</h4>
                  <p className="text-xs leading-relaxed text-slate-400">{step.description}</p>
                  
                  {idx < journeySteps.length - 1 && (
                    <div className="hidden md:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 text-[#29b6f6] font-bold text-xs pointer-events-none">
                      &rarr;
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
