import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Terminal } from 'lucide-react';

export const Footer: React.FC = () => {
  const { personal } = portfolioData;

  return (
    <footer className="mt-16 border-t border-white/[0.06] bg-surface-50/40 py-10 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center text-xs text-zinc-500 sm:flex-row sm:px-6 sm:text-left">
        <div>
          <p>© {new Date().getFullYear()} {personal.name}. Built with Modern Bento Grid architecture.</p>
          <p className="mt-0.5 text-[11px] text-zinc-600">
            Designed for 100/100 performance & frictionless recruiter scanning.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 font-mono text-[11px] text-zinc-400">
            <Terminal className="h-3.5 w-3.5 text-indigo-400" />
            React + TypeScript + Tailwind
          </span>
        </div>
      </div>
    </footer>
  );
};
