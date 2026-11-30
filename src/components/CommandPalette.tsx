import React, { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { Search, FolderGit2, Mail, Download, Layers, ExternalLink, X, GraduationCap, Sun, Moon, Award } from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose, theme, onToggleTheme }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // parent toggles
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      id: 'projects',
      label: 'Jump to Projects',
      icon: <FolderGit2 className="h-4 w-4 text-indigo-400" />,
      perform: () => {
        window.location.hash = '#projects';
        onClose();
      },
    },
    {
      id: 'education',
      label: 'View Education & Academic Background',
      icon: <GraduationCap className="h-4 w-4 text-amber-400" />,
      perform: () => {
        window.location.hash = '#education';
        onClose();
      },
    },
    {
      id: 'certifications',
      label: 'View Certifications & Achievements',
      icon: <Award className="h-4 w-4 text-amber-400" />,
      perform: () => {
        window.location.hash = '#certifications';
        onClose();
      },
    },
    {
      id: 'stack',
      label: 'Explore Tech Stack',
      icon: <Layers className="h-4 w-4 text-sky-400" />,
      perform: () => {
        window.location.hash = '#stack';
        onClose();
      },
    },
    {
      id: 'theme',
      label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
      icon: theme === 'dark' ? (
        <Sun className="h-4 w-4 text-amber-400" />
      ) : (
        <Moon className="h-4 w-4 text-indigo-400" />
      ),
      perform: () => {
        onToggleTheme();
        onClose();
      },
    },
    {
      id: 'resume',
      label: 'Download Resume (PDF)',
      icon: <Download className="h-4 w-4 text-pink-400" />,
      perform: () => {
        const a = document.createElement('a');
        a.href = portfolioData.personal.resumeUrl;
        a.download = 'John_Ray_Siglos_Resume.pdf';
        a.click();
        onClose();
      },
    },
    {
      id: 'contact',
      label: 'Get in Touch / Copy Email',
      icon: <Mail className="h-4 w-4 text-emerald-400" />,
      perform: () => {
        const email = portfolioData.socials.find((s) => s.platform.toLowerCase() === 'email')?.username || 'johnraysiglos@gmail.com';
        navigator.clipboard.writeText(email);
        alert(`Copied ${email} to clipboard!`);
        onClose();
      },
    },
    ...portfolioData.projects
      .filter((p) => Boolean(p.liveUrl || p.githubUrl))
      .map((p) => ({
        id: `proj-${p.id}`,
        label: `Project: ${p.title}`,
        icon: <ExternalLink className="h-4 w-4 text-zinc-400" />,
        perform: () => {
          if (p.liveUrl) window.open(p.liveUrl, '_blank');
          else if (p.githubUrl) window.open(p.githubUrl, '_blank');
          onClose();
        },
      })),
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 p-4 pt-20 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-surface-50 p-2 shadow-2xl shadow-black/80">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 border-b border-white/5 px-3 py-2.5">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Type a command or search projects..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-sm text-white placeholder-zinc-500 outline-none"
          />
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-zinc-400 hover:bg-white/5 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Action Results */}
        <div className="max-h-72 overflow-y-auto p-1.5 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-zinc-500">
              No matching commands or projects found.
            </div>
          ) : (
            filtered.map((action) => (
              <button
                key={action.id}
                onClick={action.perform}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white"
              >
                {action.icon}
                <span className="flex-1">{action.label}</span>
                <span className="text-[10px] font-mono text-zinc-600">Enter ↵</span>
              </button>
            ))
          )}
        </div>

        {/* Footer shortcuts hint */}
        <div className="border-t border-white/5 px-3 py-2 flex items-center justify-between text-[11px] font-mono text-zinc-500">
          <span>Navigation</span>
          <div className="flex gap-2">
            <span>Esc to close</span>
          </div>
        </div>
      </div>
    </div>
  );
};
