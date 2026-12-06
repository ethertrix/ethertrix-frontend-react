'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { fallbackClientProjects } from '@/lib/fallback-data';

const categories = ['All', 'Sports Technology', 'SaaS', 'Operations & Fleet', 'Legal Tech'];

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredProjects = fallbackClientProjects.filter((project) => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Sports Technology') return project.category.includes('Sports');
    if (activeCategory === 'SaaS') return project.category.includes('SaaS');
    if (activeCategory === 'Operations & Fleet') return project.category.includes('Fleet') || project.category.includes('Operations');
    if (activeCategory === 'Legal Tech') return project.category.includes('Legal');
    return true;
  });

  return (
    <section id="portfolio" className="relative py-20 lg:py-28 border-t border-white/[0.08] bg-[#05080f]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#29b6f6]">
            Engineering Track Record
          </span>
          <h2 className="font-display text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl uppercase">
            Portfolio &amp; <span className="text-brand-gradient">Solutions</span>
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-slate-300">
            Real systems engineered for high-concurrency operations, mission-critical workflows, and enterprise compliance.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                activeCategory === cat
                  ? 'bg-[#ff6d1a] text-slate-950 shadow-md shadow-[#ff6d1a]/25'
                  : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-[#29b6f6]/40 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.slug}
              className="arena-card group rounded-3xl p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider border ${
                      project.type === 'Internal Product'
                        ? 'bg-[#ff6d1a]/15 text-[#ff6d1a] border-[#ff6d1a]/30'
                        : 'bg-[#29b6f6]/15 text-[#29b6f6] border-[#29b6f6]/30'
                    }`}
                  >
                    {project.type}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    {project.industry}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-white group-hover:text-[#29b6f6] transition-colors">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                <div className="mt-6 space-y-3 rounded-xl border border-white/5 bg-[#05080f]/80 p-4 text-xs">
                  <div>
                    <span className="font-bold text-slate-400 uppercase tracking-wider block text-[10px]">Challenge</span>
                    <span className="text-slate-300">{project.challenge}</span>
                  </div>
                  <div>
                    <span className="font-bold text-[#29b6f6] uppercase tracking-wider block text-[10px]">Solution</span>
                    <span className="text-slate-300">{project.solution}</span>
                  </div>
                </div>

                <div className="mt-6">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                    Key Capabilities:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="inline-flex items-center gap-1 rounded-md bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-300 border border-white/5"
                      >
                        <Check className="h-3 w-3 text-[#ff6d1a]" />
                        <span>{cap}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-white/5 px-2 py-0.5 text-[10px] font-mono text-slate-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  href={project.slug === 'sports-os' ? '/products/sports-os' : `/portfolio/${project.slug}`}
                  className="group/link inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#ff6d1a] hover:text-[#ff8138] transition-colors"
                >
                  <span>Explore System</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
