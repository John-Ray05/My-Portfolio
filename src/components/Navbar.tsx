import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Command, Download, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  onOpenCommand: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommand, theme, onToggleTheme }) => {
  const { personal } = portfolioData;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.06] bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand / Monogram */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/5 font-mono text-sm font-bold text-white transition group-hover:border-indigo-500/40 group-hover:bg-indigo-500/10">
            {personal.name.slice(0, 1)}
          </div>
          <span className="font-semibold tracking-tight text-white group-hover:text-zinc-200">
            {personal.name}
          </span>
        </a>

        {/* Center / Right Controls */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Command Palette Trigger */}
          <button
            onClick={onOpenCommand}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-400 transition hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
          >
            <Command className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Commands</span>
            <kbd className="hidden sm:inline-flex rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] font-mono text-zinc-400">
              ⌘K
            </kbd>
          </button>

          {/* Quick Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 text-xs font-medium text-zinc-400">
            <a href="#projects" className="rounded-lg px-2.5 py-1.5 transition hover:text-white">
              Projects
            </a>
            <a href="#education" className="rounded-lg px-2.5 py-1.5 transition hover:text-white">
              Education
            </a>
            <a href="#stack" className="rounded-lg px-2.5 py-1.5 transition hover:text-white">
              Stack
            </a>
            <a href="#certifications" className="rounded-lg px-2.5 py-1.5 transition hover:text-white">
              Courses &amp; Certificates
            </a>
            <a href="#contact" className="rounded-lg px-2.5 py-1.5 transition hover:text-white">
              Contact
            </a>
          </nav>

          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-indigo-500" />
            )}
          </button>

          {/* Resume CTA */}
          <a
            href={personal.resumeUrl}
            download="John_Ray_Siglos_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-300 transition hover:bg-indigo-500/20"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>
        </div>
      </div>
    </header>
  );
};
