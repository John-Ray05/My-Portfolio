import React, { useEffect, useState } from 'react';
import { BentoCard } from './BentoCard';
import { portfolioData } from '../data/portfolioData';
import { MapPin, Clock, Sparkles, ArrowUpRight } from 'lucide-react';

export const HeroCard: React.FC = () => {
  const { personal } = portfolioData;
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('en-US', {
          timeZone: personal.timezone,
          hour: 'numeric',
          minute: 'numeric',
          second: 'numeric',
          hour12: true,
        });
        setTime(formatter.format(now));
      } catch {
        setTime(new Date().toLocaleTimeString());
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [personal.timezone]);

  return (
    <BentoCard className="md:col-span-2 md:row-span-2 justify-between">
      {/* Top Header: Availability & Location/Time */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          {personal.status.text}
        </div>

        {/* Live Location & Clock */}
        <div className="flex items-center gap-3 text-xs text-zinc-400">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-zinc-500" />
            {personal.location}
          </span>
          <span className="text-zinc-600">•</span>
          <span className="inline-flex items-center gap-1 font-mono text-zinc-300">
            <Clock className="h-3.5 w-3.5 text-zinc-500" />
            {time || '--:--:--'}
          </span>
        </div>
      </div>

      {/* Middle: Profile Identity */}
      <div className="my-6 space-y-4">
        <div className="flex items-center gap-4">
          <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-indigo-500/30 bg-gradient-to-tr from-indigo-600/30 via-violet-600/20 to-cyan-500/20 p-0.5 shadow-lg shadow-indigo-500/10">
            <span className="font-mono text-2xl font-bold tracking-tight text-white">
              {(() => {
                const parts = personal.name.trim().split(/\s+/);
                return parts.length >= 2
                  ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
                  : personal.name.slice(0, 2).toUpperCase();
              })()}
            </span>
            <div className="absolute -bottom-1 -right-1 rounded-full border-2 border-background bg-indigo-500 p-0.5 text-white">
              <Sparkles className="h-3 w-3" />
            </div>
          </div>

          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {personal.name}
            </h1>
            <p className="text-sm font-medium text-indigo-400">
              {personal.title}
            </p>
            <div className="mt-1 flex items-center gap-1.5 text-[11px] font-mono text-amber-300/90">
              <Sparkles className="h-3 w-3 text-amber-400 shrink-0" />
              <span>Hired full-time pre-graduation (July 2024)</span>
            </div>
          </div>
        </div>

        <p className="text-base leading-relaxed text-zinc-200">
          {personal.headline}
        </p>

        <p className="text-sm leading-relaxed text-zinc-400">
          {personal.shortBio}
        </p>
      </div>

      {/* Bottom Action Footer */}
      <div className="flex flex-wrap items-center gap-3 pt-2">
        <a
          href="#projects"
          className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
        >
          View Selected Work
          <ArrowUpRight className="h-4 w-4" />
        </a>
        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-zinc-200 transition hover:bg-white/[0.08]"
        >
          Get in Touch
        </a>
      </div>
    </BentoCard>
  );
};
