import React from 'react';
import { BentoCard } from './BentoCard';
import { Project } from '../types';
import { ExternalLink, Github, Zap, FolderGit2, BookOpen, Award, Target } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  className?: string;
  onOpenCaseStudy?: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  className,
  onOpenCaseStudy,
}) => {
  const isFlagship = project.featured;

  const getMetricIcon = (category?: string) => {
    switch (category) {
      case 'professional':
        return <Zap className="h-3.5 w-3.5 text-cyan-400 shrink-0" />;
      case 'college':
        return <Award className="h-3.5 w-3.5 text-amber-400 shrink-0" />;
      default:
        return <Target className="h-3.5 w-3.5 text-indigo-400 shrink-0" />;
    }
  };

  return (
    <BentoCard
      className={className || (isFlagship ? 'md:col-span-2' : 'md:col-span-1')}
      glowColor={isFlagship ? 'rgba(59, 130, 246, 0.18)' : 'rgba(139, 92, 246, 0.12)'}
    >
      <div className="flex h-full flex-col justify-between">
        <div>
          {/* Card Top: Category Badge & Direct Links */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-indigo-400 shrink-0">
                <FolderGit2 className="h-3.5 w-3.5" />
              </span>
              <span
                className={`rounded-md px-2 py-0.5 text-[11px] font-mono uppercase tracking-wider font-medium ${
                  project.category === 'professional'
                    ? 'border border-cyan-500/30 bg-cyan-500/10 text-cyan-300'
                    : 'border border-amber-500/30 bg-amber-500/10 text-amber-300'
                }`}
              >
                {project.category === 'professional' ? 'Industry Work' : project.category === 'personal' ? 'Personal Project' : project.id === 'bims-v2' ? 'Capstone' : 'College Project'}
              </span>
            </div>

            <div className="flex items-center gap-1">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} source code`}
                  className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} live demo`}
                  className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* Optional Visual Thumbnail */}
          {project.thumbnailUrl && (
            <div
              onClick={() => onOpenCaseStudy?.(project)}
              className="mt-3.5 overflow-hidden rounded-xl border border-white/10 bg-black/40 cursor-pointer group/thumb relative"
            >
              <img
                src={project.thumbnailUrl}
                alt={project.title}
                className={`h-32 sm:h-36 w-full transition duration-300 group-hover/thumb:scale-105 ${project.id === 'core-customizer' ? 'object-contain' : 'object-cover object-top'}`}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-20" />
              <div className="absolute bottom-2 right-2 rounded-lg bg-black/60 px-2 py-0.5 text-[10px] font-mono text-zinc-300 backdrop-blur-sm opacity-0 group-hover/thumb:opacity-100 transition">
                Click to explore case study
              </div>
            </div>
          )}

          {/* Title & Role */}
          <div className="mt-3.5">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                {project.title}
              </h3>
            </div>
            {project.role && (
              <p className="mt-0.5 text-xs font-mono text-indigo-400">
                {project.role}
              </p>
            )}
          </div>

          {/* Tight 2-line Description */}
          <p className="mt-2 text-xs leading-relaxed text-zinc-300 line-clamp-2">
            {project.description}
          </p>

          {/* Measurable Metric Callout */}
          {project.metrics && (
            <div className="mt-3 flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-mono text-zinc-200">
              {getMetricIcon(project.category)}
              <span className="truncate">{project.metrics}</span>
            </div>
          )}

          {/* Short Challenge Solved Callout */}
          {project.challengeSolved && (
            <p className="mt-2 text-[11px] text-zinc-400 italic">
              <span className="font-semibold text-zinc-300 not-italic">Solved: </span>
              {project.challengeSolved}
            </p>
          )}
        </div>

        {/* Card Bottom: Tech Stack & Proof Buttons (Pinned to Bottom) */}
        <div className="mt-4 pt-3 border-t border-white/5 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 5).map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/5 bg-white/[0.03] px-2 py-0.5 text-[11px] font-mono text-zinc-400"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Row */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => onOpenCaseStudy?.(project)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-300 transition hover:bg-indigo-500/20 active:scale-[0.98]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Case Study & Details
            </button>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-xl bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </BentoCard>
  );
};
