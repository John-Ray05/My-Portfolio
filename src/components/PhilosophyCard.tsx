import React, { useState } from 'react';
import { BentoCard } from './BentoCard';
import { portfolioData } from '../data/portfolioData';
import { Bug, ChevronDown, ChevronUp, Award } from 'lucide-react';

export const PhilosophyCard: React.FC = () => {
  const { hardestBug } = portfolioData;
  const [isOpen, setIsOpen] = useState(false);

  return (
    <BentoCard className="md:col-span-4" glowColor="rgba(245, 158, 11, 0.12)">
      <div className="flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10 text-amber-400">
              <Bug className="h-3.5 w-3.5" />
            </span>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
                Behind The Code
              </span>
              <h3 className="text-sm font-bold text-white sm:text-base">
                {hardestBug.title}
              </h3>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-zinc-300 transition hover:bg-white/10 hover:text-white"
          >
            <span>{isOpen ? 'Collapse Breakdown' : 'Read Deep Dive'}</span>
            {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>

        {/* Collapsible / Expandable Details */}
        <div
          className={`overflow-hidden transition-all duration-300 ${
            isOpen ? 'mt-4 max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="grid gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4 text-xs sm:grid-cols-3">
            <div className="space-y-1">
              <span className="font-mono font-semibold text-rose-400 uppercase text-[10px]">
                The Problem
              </span>
              <p className="leading-relaxed text-zinc-300">
                {hardestBug.problem}
              </p>
            </div>

            <div className="space-y-1">
              <span className="font-mono font-semibold text-sky-400 uppercase text-[10px]">
                The Solution & Profiling
              </span>
              <p className="leading-relaxed text-zinc-300">
                {hardestBug.solution}
              </p>
            </div>

            <div className="space-y-1">
              <span className="font-mono font-semibold text-emerald-400 uppercase text-[10px]">
                The Measurable Result
              </span>
              <p className="leading-relaxed text-zinc-300">
                {hardestBug.impact}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom subtle bar when collapsed */}
        {!isOpen && (
          <div className="mt-3 flex items-center justify-between text-xs text-zinc-400">
            <span className="truncate pr-4 text-zinc-400">
              {hardestBug.impact}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400 shrink-0">
              <Award className="h-3 w-3 text-amber-400" />
              60 FPS Target
            </span>
          </div>
        )}
      </div>
    </BentoCard>
  );
};
