import React from 'react';
import { BentoCard } from './BentoCard';
import { portfolioData } from '../data/portfolioData';
import { Code2 } from 'lucide-react';

export const StatusCard: React.FC = () => {
  const { nowPlayingOrDoing } = portfolioData;
  return (
    <BentoCard className="md:col-span-1 justify-between" glowColor="rgba(16, 185, 129, 0.15)">
      <div>
        <Code2 className="h-5 w-5 text-emerald-400" />
        <h3 className="mt-4 text-sm font-bold text-white">{nowPlayingOrDoing.title}</h3>
        <p className="mt-2 text-sm text-zinc-300">{nowPlayingOrDoing.subtitle}</p>
        <p className="mt-2 text-xs leading-relaxed text-zinc-400">{nowPlayingOrDoing.details}</p>
      </div>
    </BentoCard>
  );
};
