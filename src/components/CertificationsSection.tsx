import React from 'react';
import { BentoCard } from './BentoCard';
import { Award, Clock, ShieldCheck, Trophy, Wrench } from 'lucide-react';

export const CertificationsSection: React.FC = () => {
  const teaserCategories = [
    {
      title: 'Technical Certifications',
      description: 'Cloud, full-stack web, and specialized engineering credentials.',
      icon: <ShieldCheck className="h-4 w-4 text-indigo-400" />,
      status: 'Curating',
    },
    {
      title: 'Awards & Honors',
      description: 'Academic distinctions, capstone recognitions, and team milestones.',
      icon: <Trophy className="h-4 w-4 text-amber-400" />,
      status: 'Curating',
    },
    {
      title: 'Verified Badges',
      description: 'Direct credential IDs and issuer verification links.',
      icon: <Award className="h-4 w-4 text-emerald-400" />,
      status: 'Planned',
    },
  ];

  return (
    <section id="certifications" className="space-y-6 pt-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-amber-400">
            <Award className="h-4 w-4" />
            Credentials &amp; Recognition
          </div>
          <h2 className="mt-1 text-xl font-extrabold text-white sm:text-2xl">
            Certifications &amp; Achievements
          </h2>
          <p className="mt-1 text-xs text-zinc-400 max-w-2xl">
            Verified technical certifications, academic honors, and career recognitions.
          </p>
        </div>

        <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3.5 py-1.5 text-xs font-mono font-medium text-amber-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
          </span>
          Under Development
        </div>
      </div>

      {/* Teaser Card */}
      <BentoCard
        className="border-dashed border-white/15"
        glowColor="rgba(245, 158, 11, 0.12)"
      >
        <div className="flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-400">
                <Wrench className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-bold text-white">
                  Section Under Active Development
                </h3>
                <p className="mt-1 text-xs text-zinc-400 max-w-2xl leading-relaxed">
                  Currently compiling and verifying certificates, academic awards, and credential links to showcase here soon.
                </p>
              </div>
            </div>

            <div className="inline-flex shrink-0 items-center gap-1.5 self-start sm:self-center rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] font-mono text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-amber-400" />
              <span>Coming Soon</span>
            </div>
          </div>

          {/* Preview Placeholders */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {teaserCategories.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-xl border border-dashed border-white/10 bg-white/[0.02] p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                      {item.icon}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-mono text-zinc-400">
                      {item.status}
                    </span>
                  </div>
                  <h4 className="mt-3 text-xs font-bold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-[11px] text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.05]">
                  <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-amber-500/50 to-indigo-500/50" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </BentoCard>
    </section>
  );
};
