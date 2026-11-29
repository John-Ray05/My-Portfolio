import React from 'react';
import { BentoCard } from './BentoCard';
import { portfolioData } from '../data/portfolioData';
import { GraduationCap, Calendar, MapPin, CheckCircle2, Users, Award } from 'lucide-react';

export const EducationSection: React.FC = () => {
  const { education, organizations } = portfolioData;

  return (
    <section id="education" className="space-y-6 pt-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-amber-400">
            <GraduationCap className="h-4 w-4" />
            Academic Foundations & Leadership
          </div>
          <h2 className="mt-1 text-xl font-extrabold text-white sm:text-2xl">
            Education & Student Organizations
          </h2>
        </div>
        <div className="text-xs font-mono text-zinc-400">
          Formal training • Leadership roles
        </div>
      </div>

      {/* Grid: 2 Education Cards + 1 Organization Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
        {/* Education 1: College (LVCC) */}
        {education[0] && (
          <BentoCard
            className="md:col-span-1 justify-between border-amber-500/20"
            glowColor="rgba(245, 158, 11, 0.12)"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="h-16 w-16 overflow-hidden rounded-full border border-white/20 bg-white p-0.5 shrink-0 shadow-lg">
                  <img
                    src={education[0].logo}
                    alt={education[0].institution}
                    className="h-full w-full rounded-full object-contain"
                  />
                </div>
                <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-amber-300">
                  {education[0].badge}
                </span>
              </div>

              <div className="mt-4">
                <h3 className="text-base font-bold text-white group-hover:text-amber-200 transition-colors">
                  {education[0].institution}
                </h3>
                <p className="mt-1 text-xs font-medium text-amber-300/90 font-mono">
                  {education[0].degree}
                </p>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1 font-mono text-zinc-300">
                  <Calendar className="h-3.5 w-3.5 text-zinc-500" />
                  {education[0].period}
                </span>
                {education[0].location && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                    {education[0].location}
                  </span>
                )}
              </div>

              {education[0].highlights && (
                <ul className="mt-4 space-y-2 text-xs text-zinc-300">
                  {education[0].highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-500">
              <span>Degree Conferred</span>
              <span className="font-semibold text-zinc-300">Graduated {education[0].graduatedYear}</span>
            </div>
          </BentoCard>
        )}

        {/* Education 2: Senior High School (AICS) */}
        {education[1] && (
          <BentoCard
            className="md:col-span-1 justify-between"
            glowColor="rgba(56, 189, 248, 0.12)"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="h-16 w-16 overflow-hidden rounded-full border border-white/20 bg-white p-0.5 shrink-0 shadow-lg">
                  <img
                    src={education[1].logo}
                    alt={education[1].institution}
                    className="h-full w-full rounded-full object-contain"
                  />
                </div>
                <span className="rounded-md border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-sky-300">
                  {education[1].badge}
                </span>
              </div>

              <div className="mt-4">
                <h3 className="text-base font-bold text-white group-hover:text-sky-200 transition-colors">
                  {education[1].institution}
                </h3>
                <p className="mt-1 text-xs font-medium text-sky-300/90 font-mono">
                  {education[1].degree}
                </p>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1 font-mono text-zinc-300">
                  <Calendar className="h-3.5 w-3.5 text-zinc-500" />
                  {education[1].period}
                </span>
                {education[1].location && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                    {education[1].location}
                  </span>
                )}
              </div>

              {education[1].highlights && (
                <ul className="mt-4 space-y-2 text-xs text-zinc-300">
                  {education[1].highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-sky-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-500">
              <span>Diploma Conferred</span>
              <span className="font-semibold text-zinc-300">Graduated {education[1].graduatedYear}</span>
            </div>
          </BentoCard>
        )}

        {/* Organization & Leadership (AIM) */}
        {organizations[0] && (
          <BentoCard
            className="md:col-span-1 justify-between border-violet-500/20"
            glowColor="rgba(139, 92, 246, 0.15)"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="h-16 w-16 overflow-hidden rounded-full border border-white/20 bg-white p-0.5 shrink-0 shadow-lg">
                  <img
                    src={organizations[0].logo}
                    alt={organizations[0].name}
                    className="h-full w-full rounded-full object-contain"
                  />
                </div>
                <span className="rounded-md border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-violet-300">
                  Leadership Role
                </span>
              </div>

              <div className="mt-4">
                <h3 className="text-base font-bold text-white group-hover:text-violet-200 transition-colors">
                  {organizations[0].name}
                </h3>
                <div className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-violet-300 font-mono">
                  <Users className="h-3.5 w-3.5 text-violet-400" />
                  <span>{organizations[0].role}</span>
                </div>
              </div>

              <div className="mt-2.5 flex items-center gap-1 text-xs font-mono text-zinc-400">
                <Calendar className="h-3.5 w-3.5 text-zinc-500" />
                <span>{organizations[0].period}</span>
              </div>

              {organizations[0].highlights && (
                <ul className="mt-4 space-y-2 text-xs text-zinc-300">
                  {organizations[0].highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Award className="h-3.5 w-3.5 text-violet-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-500">
              <span>Department Head</span>
              <span className="font-semibold text-zinc-300">Creative Direction</span>
            </div>
          </BentoCard>
        )}
      </div>
    </section>
  );
};
