import React from 'react';
import { BentoCard } from './BentoCard';
import { portfolioData } from '../data/portfolioData';
import { FileText, Download, CheckCircle2 } from 'lucide-react';

export const ResumeCard: React.FC = () => {
  const { personal } = portfolioData;

  return (
    <BentoCard className="md:col-span-1 justify-between" glowColor="rgba(236, 72, 153, 0.15)">
      <div>
        <div className="flex items-center justify-between">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-pink-500/20 bg-pink-500/10 text-pink-400">
            <FileText className="h-3.5 w-3.5" />
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400">
            <CheckCircle2 className="h-3 w-3" />
            ATS-Optimized
          </span>
        </div>

        <div className="mt-4">
          <h3 className="text-sm font-bold text-white">Curriculum Vitae</h3>
          <p className="mt-1 text-xs text-zinc-400">
            Comprehensive overview of engineering experience, stack history & impact.
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <a
          href={personal.resumeUrl}
          download="John_Ray_Siglos_Resume.pdf"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20 active:scale-[0.98]"
        >
          <Download className="h-3.5 w-3.5" />
          Download Resume (PDF)
        </a>
      </div>
    </BentoCard>
  );
};
