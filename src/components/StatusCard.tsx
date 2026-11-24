import React from 'react';
import { BentoCard } from './BentoCard';
import { portfolioData } from '../data/portfolioData';
import { Activity, Radio } from 'lucide-react';

export const StatusCard: React.FC = () => {
  const { nowPlayingOrDoing } = portfolioData;

  return (
    <BentoCard className="md:col-span-1 justify-between" glowColor="rgba(16, 185, 129, 0.15)">
      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400">
              Live Focus
            </span>
          </div>

          <Radio className="h-4 w-4 text-zinc-500" />
        </div>

        <div className="mt-4">
          <div className="text-xs font-medium text-zinc-400">
            {nowPlayingOrDoing.title}
          </div>
          <div className="mt-1 text-sm font-bold text-white">
            {nowPlayingOrDoing.subtitle}
          </div>
          <p className="mt-1.5 text-xs text-zinc-400">
            {nowPlayingOrDoing.details}
          </p>
        </div>
      </div>

      {/* Mini equalizer animation */}
      <div className="mt-4 flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2">
        <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-400">
          <Activity className="h-3.5 w-3.5 text-indigo-400" />
          <span>Active Session</span>
        </div>

        <div className="flex items-end gap-1 h-3">
          <span className="w-1 bg-indigo-500/80 rounded-full animate-[pulse_1s_ease-in-out_infinite] h-3" />
          <span className="w-1 bg-indigo-400/80 rounded-full animate-[pulse_0.7s_ease-in-out_infinite] h-2" />
          <span className="w-1 bg-indigo-300/80 rounded-full animate-[pulse_1.2s_ease-in-out_infinite] h-3.5" />
          <span className="w-1 bg-indigo-500/80 rounded-full animate-[pulse_0.9s_ease-in-out_infinite] h-1.5" />
        </div>
      </div>
    </BentoCard>
  );
};
