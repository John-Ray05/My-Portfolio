import React, { useState } from 'react';
import { BentoCard } from './BentoCard';
import { portfolioData } from '../data/portfolioData';
import { Layers, Terminal, Database, Wrench } from 'lucide-react';

export const TechStackCard: React.FC = () => {
  const { skills } = portfolioData;
  const [activeCategory, setActiveCategory] = useState<string>(skills[0]?.category || 'Frontend');

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'frontend':
        return <Layers className="h-3.5 w-3.5" />;
      case 'backend & db':
      case 'backend':
        return <Database className="h-3.5 w-3.5" />;
      default:
        return <Wrench className="h-3.5 w-3.5" />;
    }
  };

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
          <span className="text-[11px] font-mono text-zinc-500">Core Tools</span>
        </div>

        {/* Category Tabs */}
        <div className="mt-3 flex gap-1 rounded-xl border border-white/5 bg-white/[0.02] p-1">
          {skills.map((cat) => (
            <button
              key={cat.category}
              onClick={() => setActiveCategory(cat.category)}
              className={`flex-1 rounded-lg px-2 py-1 text-[11px] font-medium transition-all ${
                activeCategory === cat.category
                  ? 'bg-white/10 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {cat.category.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Skill Badges */}
        <div className="mt-4 flex flex-wrap gap-2">
          {currentCategory?.skills.map((skill) => (
            <div
              key={skill.name}
              className="group/skill flex items-center gap-1.5 rounded-lg border border-white/5 bg-white/[0.03] px-2.5 py-1.5 text-xs font-mono text-zinc-300 transition hover:border-indigo-500/30 hover:bg-indigo-500/5 hover:text-white"
            >
              <span className="text-zinc-500 group-hover/skill:text-indigo-400">
                {getCategoryIcon(currentCategory.category)}
              </span>
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="pt-4 text-[11px] text-zinc-500">
        Selected for reliability, developer velocity & performance.
      </p>
    </BentoCard>
  );
};
