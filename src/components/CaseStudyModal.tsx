import React, { useEffect } from 'react';
import { Project } from '../types';
import { X, ExternalLink, Github, CheckCircle2, Cpu, Wrench, ShieldCheck } from 'lucide-react';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const { caseStudy } = project;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/10 bg-surface-50 p-6 sm:p-8 shadow-2xl shadow-black/90 text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-mono font-semibold text-indigo-300">
                {project.category === 'professional' ? 'Industry Case Study' : project.category === 'personal' ? 'Personal Project' : project.id === 'bims-v2' ? 'Capstone Study' : 'College Project'}
              </span>
              {project.role && (
                <span className="text-xs font-mono text-zinc-400">
                  • Role: <span className="text-zinc-200">{project.role}</span>
                </span>
              )}
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
              {project.title}
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              {project.tagline}
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-xl border border-white/10 bg-white/5 p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Thumbnail Preview Banner */}
        {project.thumbnailUrl && (
          <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-black/40">
            <img
              src={project.thumbnailUrl}
              alt={`${project.title} preview`}
              className="h-48 sm:h-64 w-full object-cover object-top"
              loading="lazy"
            />
          </div>
        )}

        {/* Modal Body */}
        <div className="mt-6 space-y-6 text-sm">
          {/* Overview & Context */}
          <div>
            <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-indigo-400">
              <ShieldCheck className="h-4 w-4" />
              Project Context & Scope
            </h3>
            <p className="mt-2 text-zinc-300 leading-relaxed">
              {caseStudy?.summary || project.description}
            </p>
          </div>

          {/* Live Deployments across US Brands (if available) */}
          {project.liveBrandLinks && project.liveBrandLinks.length > 0 && (
            <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-indigo-400 font-semibold">
                  <ExternalLink className="h-4 w-4" />
                  Live US Brand Portals (Click to Test)
                </h3>
                <span className="text-[11px] font-mono text-indigo-300/80">9 Production Brands</span>
              </div>
              <p className="mt-1 text-xs text-zinc-400">
                The uniform builder is live and actively used by coaches, teams, and sales reps across these US partner brands:
              </p>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {project.liveBrandLinks.map((brand) => (
                  <a
                    key={brand.code}
                    href={brand.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group/brand flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-zinc-300 transition hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-white"
                  >
                    <div className="truncate">
                      <span className="font-semibold text-white">{brand.name}</span>
                      <span className="ml-1 text-[10px] font-mono text-zinc-500">[{brand.code}]</span>
                    </div>
                    <ExternalLink className="h-3 w-3 text-zinc-500 transition group-hover/brand:text-indigo-400 group-hover/brand:translate-x-0.5 shrink-0 ml-1.5" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Measurable Achievements */}
          {caseStudy?.keyAchievements && caseStudy.keyAchievements.length > 0 && (
            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 sm:p-5">
              <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                <CheckCircle2 className="h-4 w-4" />
                Measurable Impact & Outcomes
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-zinc-300">
                {caseStudy.keyAchievements.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technical Architecture */}
          {caseStudy?.technicalHighlights && caseStudy.technicalHighlights.length > 0 && (
            <div>
              <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-400">
                <Cpu className="h-4 w-4" />
                Technical Architecture & Implementation
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-zinc-300">
                {caseStudy.technicalHighlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-cyan-400 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Challenge Solved */}
          {project.challengeSolved && (
            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
              <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber-400 font-semibold">
                <Wrench className="h-4 w-4" />
                Key Challenge Solved
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                {project.challengeSolved}
              </p>
            </div>
          )}

          {/* Tech Stack Pills */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
              Technologies Utilized
            </h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-mono text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer Links */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div className="text-xs text-zinc-500 font-mono">
            {project.category === 'professional' ? 'Proprietary Industry Work' : project.category === 'personal' ? 'Personal Project' : 'Academic Work'}
          </div>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-200 transition hover:bg-white/10"
              >
                <Github className="h-4 w-4" />
                View Repository
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                <ExternalLink className="h-4 w-4" />
                Open Live Demo
              </a>
            )}
            <button
              onClick={onClose}
              className="rounded-xl border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-400 hover:text-white"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
