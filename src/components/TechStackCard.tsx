import React, { useState } from 'react';
import { BentoCard } from './BentoCard';
import { portfolioData } from '../data/portfolioData';
import { Terminal, ArrowUpRight } from 'lucide-react';
import { TechLogo } from './TechLogo';

export const TechStackCard: React.FC = () => {
  const { skills } = portfolioData;
  const [activeCategory, setActiveCategory] = useState<string>(skills[0]?.category || 'Frontend');

  const currentCategory = skills.find((s) => s.category === activeCategory) || skills[0];

  return (
    <BentoCard className="md:col-span-1 justify-between">
      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-indigo-500/20 bg-indigo-500/10 text-indigo-400">
              <Terminal className="h-3.5 w-3.5" />
            </span>
            <h3 className="text-sm font-bold text-white">Tech Stack</h3>
          </div>
          <a
            href="#stack"
            aria-label="Jump to full tech stack section"
            className="text-[11px] font-mono text-indigo-400 hover:text-indigo-300 transition inline-flex items-center gap-0.5"
          >
            <span>Full Stack</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>

        {/* Category Tabs */}
        <div className="mt-3 flex gap-1 rounded-xl border border-white/5 bg-white/[0.02] p-1 overflow-x-auto">
          {skills.slice(0, 4).map((cat) => (
            <button
              key={cat.category}
              onClick={() => setActiveCategory(cat.category)}
              className={`flex-1 whitespace-nowrap rounded-lg px-2 py-1 text-[11px] font-medium transition-all ${
                activeCategory === cat.category
                  ? 'bg-white/10 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {cat.category.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Skill Badges with Official Logos */}
        <div className="mt-4 flex flex-wrap gap-2">
          {currentCategory?.skills.slice(0, 6).map((skill) => (
            <div
              key={skill.name}
              className="group/skill flex items-center gap-2 rounded-lg border border-white/5 bg-white/[0.03] px-2.5 py-1.5 text-xs font-mono text-zinc-300 transition hover:border-indigo-500/30 hover:bg-indigo-500/5 hover:text-white"
            >
              <TechLogo name={skill.name} className="h-3.5 w-3.5 shrink-0 transition group-hover/skill:scale-110" />
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-zinc-500">
        <span>Frameworks, tooling & tests</span>
        <a href="#stack" className="text-indigo-400 hover:underline">
          Explore all →
        </a>
      </div>
    </BentoCard>
  );
};
