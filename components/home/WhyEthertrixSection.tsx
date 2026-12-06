import { Brain, Cpu, Compass, Handshake } from 'lucide-react';

const whyUsPoints = [
  {
    title: 'Product Thinking',
    headline: "We don't just build features.",
    description: 'We think deeply about end-to-end product usability, data coherence, operator incentives, user lifecycle, and sustainable business models.',
    icon: Brain,
  },
  {
    title: 'Engineering Rigor',
    headline: 'Modern technology architecture designed for reliability and scale.',
    description: 'We engineer with type-safe, modular stacks (Next.js, Fastify, PostgreSQL, Flutter) built to withstand peak tournament concurrency without data corruption.',
    icon: Cpu,
  },
  {
    title: 'Domain Understanding',
    headline: 'Real-world operational knowledge of sports and business processes.',
    description: 'We understand the chaos of rainy outdoor tournament courts, referee scheduling conflicts, and driver paper logbooks before writing a single line of code.',
    icon: Compass,
  },
  {
    title: 'Long-Term Partnership',
    headline: 'We work with organizations as long-term technology partners.',
    description: 'We do not abandon platforms at launch. We provide infrastructure maintenance, continuous security audits, and architectural evolution as our partners scale.',
    icon: Handshake,
  },
];

export default function WhyEthertrixSection() {
  return (
    <section id="why-ethertrix" className="relative py-20 lg:py-28 border-t border-white/[0.08] bg-[#070c17]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#ff6d1a]">
            Our Advantage
          </span>
          <h2 className="font-display text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl uppercase">
            Why build with <span className="text-brand-gradient">Ethertrix?</span>
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-slate-300">
            Technology is only as good as the operational understanding behind it. Here is what sets our approach apart.
          </p>
        </div>

        {/* 4 Strong Points Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {whyUsPoints.map((point, idx) => {
            const Icon = point.icon;
            const isBlue = idx % 2 === 0;
            return (
              <div
                key={point.title}
                className="arena-card group rounded-3xl p-8"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${
                      isBlue
                        ? 'bg-[#29b6f6]/15 border-[#29b6f6]/30 text-[#29b6f6]'
                        : 'bg-[#ff6d1a]/15 border-[#ff6d1a]/30 text-[#ff6d1a]'
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <span className={`text-xs font-bold uppercase tracking-wider ${isBlue ? 'text-[#29b6f6]' : 'text-[#ff6d1a]'}`}>
                      Pillar 0{idx + 1}
                    </span>
                    <h3 className="font-display text-xl font-bold text-white">
                      {point.title}
                    </h3>
                  </div>
                </div>

                <h4 className="text-base font-semibold text-slate-200 mt-2">
                  {point.headline}
                </h4>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
