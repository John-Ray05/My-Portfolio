import React from 'react';
import { BentoCard } from './BentoCard';
import { portfolioData } from '../data/portfolioData';
import { Briefcase } from 'lucide-react';

export const MilestoneCard: React.FC = () => {
  const { experience } = portfolioData;
  return (
    <BentoCard className="md:col-span-2 justify-between" glowColor="rgba(245, 158, 11, 0.15)">
      <div>
        <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
          <Briefcase className="h-4 w-4" /> Work Experience
        </div>
        <h3 className="mt-3 text-lg font-bold text-white">{experience.title}</h3>
        <p className="mt-1 text-sm text-zinc-400">{experience.period}</p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300">{experience.summary}</p>
        <p className="mt-2 text-xs leading-relaxed text-zinc-400">{experience.note}</p>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/5 pt-4">
        <div><p className="text-2xl font-bold text-amber-300">55%</p><p className="text-sm text-zinc-400">Lower peak canvas memory</p></div>
        <div><p className="text-2xl font-bold text-amber-300">40%</p><p className="text-sm text-zinc-400">Less PDF generation time</p></div>
      </div>
    </BentoCard>
  );
};
