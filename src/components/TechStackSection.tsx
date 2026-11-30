import React, { useState } from 'react';
import { BentoCard } from './BentoCard';
import { portfolioData } from '../data/portfolioData';
import { TechLogo } from './TechLogo';
import { Sparkles, Terminal, Bot, Layers, Database, Code2, Wrench, Kanban } from 'lucide-react';

export const TechStackSection: React.FC = () => {
  const { skills } = portfolioData;
  const [activeTab, setActiveTab] = useState<'all' | 'engineering' | 'testing' | 'ai'>('all');

  const getCategoryIcon = (category: string) => {
    const lower = category.toLowerCase();
    if (lower.includes('testing')) {
      return <Wrench className="h-4 w-4 text-teal-400" />;
    }
    if (lower.includes('agile') || lower.includes('project')) {
      return <Kanban className="h-4 w-4 text-blue-400" />;
    }
    if (lower.includes('ai') || lower.includes('model')) {
      return <Bot className="h-4 w-4 text-cyan-400" />;
    }
    if (lower.includes('ide') || lower.includes('environment')) {
      return <Code2 className="h-4 w-4 text-violet-400" />;
    }
    if (lower.includes('frontend')) {
      return <Layers className="h-4 w-4 text-emerald-400" />;
    }
    if (lower.includes('backend')) {
      return <Database className="h-4 w-4 text-rose-400" />;
    }
    return <Terminal className="h-4 w-4 text-amber-400" />;
  };

  const getGlowColor = (category: string) => {
    const lower = category.toLowerCase();
    if (lower.includes('testing')) return 'rgba(20, 184, 166, 0.15)';
    if (lower.includes('agile') || lower.includes('project')) return 'rgba(59, 130, 246, 0.15)';
    if (lower.includes('ai') || lower.includes('model')) return 'rgba(6, 182, 212, 0.15)';
    if (lower.includes('ide') || lower.includes('environment')) return 'rgba(139, 92, 246, 0.15)';
    if (lower.includes('frontend')) return 'rgba(16, 185, 129, 0.15)';
    if (lower.includes('backend')) return 'rgba(244, 63, 94, 0.15)';
    return 'rgba(245, 158, 11, 0.15)';
  };

  const filteredCategories = skills.filter((cat) => {
    if (activeTab === 'all') return true;
    const lower = cat.category.toLowerCase();
    if (activeTab === 'engineering') {
      return lower.includes('frontend') || lower.includes('backend') || (lower.includes('tools') && !lower.includes('testing'));
    }
    if (activeTab === 'testing') {
      return lower.includes('testing') || lower.includes('agile') || lower.includes('project');
    }
    if (activeTab === 'ai') {
      return lower.includes('ai') || lower.includes('ide') || lower.includes('model');
    }
    return true;
  });

  return (
    <section id="stack" className="space-y-6 pt-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
            <Sparkles className="h-4 w-4" />
            Full-Stack, Testing & AI Ecosystem
          </div>
          <h2 className="mt-1 text-xl font-extrabold text-white sm:text-2xl">
            Technical Stack, Testing & Tooling
          </h2>
          <p className="mt-1 text-xs text-zinc-400 max-w-2xl">
            From production web frameworks and database query tuning to Docker containerization, API testing, email sandboxing, and agentic AI.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-1 text-xs font-medium">
          <button
            onClick={() => setActiveTab('all')}
            className={`rounded-lg px-3 py-1.5 transition ${
              activeTab === 'all'
                ? 'bg-cyan-500/20 text-cyan-300 shadow-sm'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            All Tools ({skills.length})
          </button>
          <button
            onClick={() => setActiveTab('engineering')}
            className={`rounded-lg px-3 py-1.5 transition ${
              activeTab === 'engineering'
                ? 'bg-emerald-500/20 text-emerald-300 shadow-sm'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            Core Web & Cloud (3)
          </button>
          <button
            onClick={() => setActiveTab('testing')}
            className={`rounded-lg px-3 py-1.5 transition ${
              activeTab === 'testing'
                ? 'bg-teal-500/20 text-teal-300 shadow-sm'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            Testing, SQL & Agile (2)
          </button>
          <button
            onClick={() => setActiveTab('ai')}
            className={`rounded-lg px-3 py-1.5 transition ${
              activeTab === 'ai'
                ? 'bg-violet-500/20 text-violet-300 shadow-sm'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            AI, LLMs & IDEs (3)
          </button>
        </div>
      </div>

      {/* Grid of Categorized Bento Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {filteredCategories.map((category) => (
          <BentoCard
            key={category.category}
            className="justify-between"
            glowColor={getGlowColor(category.category)}
          >
            <div>
              {/* Category Header */}
              <div className="flex items-center justify-between gap-2 border-b border-white/5 pb-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                    {getCategoryIcon(category.category)}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-white">
                      {category.category}
                    </h3>
                    <span className="text-[10px] font-mono text-zinc-500">
                      {category.skills.length} Tools & Utilities
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              {category.description && (
                <p className="mt-2.5 text-xs text-zinc-400 leading-relaxed">
                  {category.description}
                </p>
              )}

              {/* Skill Items List */}
              <div className="mt-4 space-y-2">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group/item flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] p-2.5 transition hover:border-white/15 hover:bg-white/[0.05]"
                  >
                    <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-lg border border-white/10 bg-surface-100 p-1 shrink-0 group-hover/item:scale-110 transition shadow-sm">
                      <TechLogo name={skill.name} className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div>
                        <span className="text-xs font-semibold text-white truncate block">
                          {skill.name}
                        </span>
                      </div>
                      {skill.detail && (
                        <p className="mt-0.5 text-[11px] text-zinc-400 line-clamp-1 leading-snug">
                          {skill.detail}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-500">
              <span>Category</span>
              <span className="text-zinc-300">Active Workflow</span>
            </div>
          </BentoCard>
        ))}
      </div>
    </section>
  );
};
