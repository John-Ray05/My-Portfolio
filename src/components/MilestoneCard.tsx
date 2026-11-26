import React from 'react';
import { BentoCard } from './BentoCard';
import { portfolioData } from '../data/portfolioData';
import { Award, Briefcase, GraduationCap, Palette, Sparkles, CheckCircle2 } from 'lucide-react';

export const MilestoneCard: React.FC = () => {
  const { milestone } = portfolioData;

  return (
    <BentoCard
      className="md:col-span-2 justify-between"
      glowColor="rgba(245, 158, 11, 0.15)"
    >
      <div>
        {/* Card Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10 text-amber-400">
              <Award className="h-4 w-4" />
            </span>
            <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-amber-300">
              {milestone.badge}
            </span>
          </div>

          <span className="flex items-center gap-1 text-[11px] font-mono text-zinc-400">
            <Sparkles className="h-3 w-3 text-amber-400" />
            July 2024
          </span>
        </div>

        {/* Title */}
        <div className="mt-3.5">
          <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-amber-200 transition-colors">
            {milestone.headline}
          </h3>
          <p className="mt-1 text-xs text-zinc-400">
            {milestone.takeaway}
          </p>
        </div>

        {/* Dual Milestones Breakdown */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {/* Milestone 1: Hired Before Graduation */}
          <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3 transition hover:border-amber-500/30 hover:bg-amber-500/[0.03]">
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-400">
                <Briefcase className="h-3 w-3" />
              </span>
              <span>Hired & Absorbed Full-Time</span>
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-xs font-mono font-bold text-amber-300">{milestone.hiredDate}</span>
              <span className="text-[10px] text-zinc-400">(Prior to college graduation)</span>
            </div>
            <p className="mt-1 text-[11px] text-zinc-400 leading-relaxed">
              Transitioned from intern to full-time software developer after high-impact delivery on core customizer modules.
            </p>
          </div>

          {/* Milestone 2: Leadership & Creatives */}
          <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3 transition hover:border-amber-500/30 hover:bg-amber-500/[0.03]">
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-indigo-500/10 text-indigo-400">
                <Palette className="h-3 w-3" />
              </span>
              <span>Department Head of Creatives</span>
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-xs font-mono font-bold text-indigo-300">{milestone.orgRole}</span>
            </div>
            <p className="mt-1 text-[11px] text-zinc-400 leading-relaxed">
              Led the creative department for AIM while concurrently serving as lead capstone developer.
            </p>
          </div>
        </div>
      </div>

      {/* Card Footer Badge */}
      <div className="mt-4 pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-zinc-400">
        <span className="inline-flex items-center gap-1.5 text-zinc-300">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
          {milestone.capstoneRole}
        </span>
        <span className="inline-flex items-center gap-1.5 text-zinc-400">
          <GraduationCap className="h-3.5 w-3.5 text-zinc-500" />
          Graduated {milestone.graduationDate}
        </span>
      </div>
    </BentoCard>
  );
};
