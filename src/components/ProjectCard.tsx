import React from 'react';
import { BentoCard } from './BentoCard';
import { Project } from '../types';
import { ExternalLink, Github, Zap, FolderGit2 } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, className }) => {
  const isFlagship = project.featured;

  return (
    <BentoCard
      className={className || (isFlagship ? 'md:col-span-2' : 'md:col-span-1')}
      glowColor={isFlagship ? 'rgba(59, 130, 246, 0.18)' : 'rgba(139, 92, 246, 0.12)'}
    >
      <div className="flex h-full flex-col justify-between space-y-4">
        {/* Card Top: Highlights and Links */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-indigo-400">
                <FolderGit2 className="h-4 w-4" />
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {project.highlight && (
                  <span className="rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 text-xs font-semibold text-indigo-300">
                    {project.highlight}
                  </span>
                )}
                {project.category && (
                  <span
                    className={`rounded-md px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider ${
                      project.category === 'professional'
                        ? 'border border-cyan-500/30 bg-cyan-500/10 text-cyan-300'
                        : 'border border-amber-500/30 bg-amber-500/10 text-amber-300'
                    }`}
                  >
                    {project.category === 'professional' ? 'Industry / Job' : 'College / Capstone'}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} source code`}
                  className="rounded-lg p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} live preview`}
                  className="rounded-lg p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* Project Title & Tagline */}
          <div className="mt-4">
            <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
              {project.title}
            </h3>
            <p className="mt-1 text-xs font-medium text-zinc-400">
              {project.tagline}
            </p>
            {project.role && (
              <div className="mt-1.5 flex items-center gap-1.5 text-[11px] font-mono text-zinc-400">
                <span className="text-zinc-600">•</span>
                <span>Role: <span className="text-indigo-300">{project.role}</span></span>
              </div>
            )}
          </div>

          {/* Project Description */}
          <p className="mt-3 text-xs leading-relaxed text-zinc-400">
            {project.description}
          </p>

          {/* Metrics Callout */}
          {project.metrics && (
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-mono font-medium text-emerald-400">
              <Zap className="h-3.5 w-3.5" />
              {project.metrics}
            </div>
          )}
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-white/5 bg-white/[0.03] px-2 py-0.5 text-[11px] font-mono text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </BentoCard>
  );
};
