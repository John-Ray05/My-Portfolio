import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroCard } from './components/HeroCard';
import { ProjectCard } from './components/ProjectCard';
import { TechStackCard } from './components/TechStackCard';
import { StatusCard } from './components/StatusCard';
import { ResumeCard } from './components/ResumeCard';
import { ContactCard } from './components/ContactCard';
import { PhilosophyCard } from './components/PhilosophyCard';
import { MilestoneCard } from './components/MilestoneCard';
import { EducationSection } from './components/EducationSection';
import { TechStackSection } from './components/TechStackSection';
import { CommandPalette } from './components/CommandPalette';
import { CaseStudyModal } from './components/CaseStudyModal';
import { Footer } from './components/Footer';
import { portfolioData } from './data/portfolioData';
import { Project } from './types';
import { Briefcase, GraduationCap, LayoutGrid, Github, ArrowRight, Mail } from 'lucide-react';

export function App() {
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'professional' | 'college'>('all');

  const flagshipProject = portfolioData.projects.find((p) => p.featured) || portfolioData.projects[0];

  const filteredProjects = portfolioData.projects.filter((p) => {
    if (activeFilter === 'all') return true;
    return p.category === activeFilter;
  });

  return (
    <div className="relative min-h-screen bg-background text-zinc-100 selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Ambient background light gradients */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-indigo-600/10 blur-[128px]" />
        <div className="absolute top-1/3 -right-20 h-96 w-96 rounded-full bg-violet-600/10 blur-[128px]" />
        <div className="absolute bottom-10 left-10 h-96 w-96 rounded-full bg-cyan-600/10 blur-[128px]" />
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Navigation Bar */}
        <Navbar onOpenCommand={() => setIsCommandOpen(true)} />

        {/* Command Palette Modal */}
        <CommandPalette
          isOpen={isCommandOpen}
          onClose={() => setIsCommandOpen(false)}
        />

        {/* Interactive Case Study Modal */}
        <CaseStudyModal
          project={selectedCaseStudy}
          onClose={() => setSelectedCaseStudy(null)}
        />

        {/* Main Bento Grid Container */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12 space-y-12">
          {/* Top Bento Dashboard */}
          <section className="grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-5">
            {/* 1. Hero Identity Card (2x2 on Desktop) */}
            <HeroCard />

            {/* 2. Flagship Project (2x1) */}
            {flagshipProject && (
              <ProjectCard
                project={flagshipProject}
                className="md:col-span-2"
                onOpenCaseStudy={setSelectedCaseStudy}
              />
            )}

            {/* 3. Milestone & Career Acceleration Card (2x1) */}
            <MilestoneCard />

            {/* 4. Tech Stack Card (1x1) */}
            <TechStackCard />

            {/* 5. Live Focus / Activity Card (1x1) */}
            <StatusCard />

            {/* 6. Resume & CV Card (1x1) */}
            <ResumeCard />

            {/* 7. Quick Connect & Socials Card (1x1) */}
            <ContactCard />
          </section>

          {/* Section: Comprehensive Works (Professional & College) */}
          <section id="projects" className="space-y-6 pt-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div>
                <h2 className="text-xl font-extrabold text-white sm:text-2xl">
                  Featured Projects & Contributions
                </h2>
                <p className="mt-1 text-xs text-zinc-400">
                  Click any project card to inspect the architectural case study, challenges solved & outcomes.
                </p>
              </div>

              {/* Category Filter Tabs */}
              <div className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-1 text-xs font-medium">
                <button
                  onClick={() => setActiveFilter('all')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition ${
                    activeFilter === 'all'
                      ? 'bg-indigo-500/20 text-indigo-300 shadow-sm'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  All ({portfolioData.projects.length})
                </button>
                <button
                  onClick={() => setActiveFilter('professional')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition ${
                    activeFilter === 'professional'
                      ? 'bg-cyan-500/20 text-cyan-300 shadow-sm'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Briefcase className="h-3.5 w-3.5" />
                  Industry ({portfolioData.projects.filter((p) => p.category === 'professional').length})
                </button>
                <button
                  onClick={() => setActiveFilter('college')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition ${
                    activeFilter === 'college'
                      ? 'bg-amber-500/20 text-amber-300 shadow-sm'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                  College ({portfolioData.projects.filter((p) => p.category === 'college').length})
                </button>
              </div>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  className="md:col-span-1"
                  onOpenCaseStudy={setSelectedCaseStudy}
                />
              ))}
            </div>

            {/* Step 7: Clear Next Step Banner */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-gradient-to-r from-surface-100 via-surface-50 to-surface-100 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-1 text-center sm:text-left">
                <h3 className="text-base sm:text-lg font-bold text-white">
                  Looking for deeper technical walk-throughs or code samples?
                </h3>
                <p className="text-xs text-zinc-400 max-w-xl">
                  Explore open repositories on GitHub, or reach out directly to discuss how my frontend & full-stack experience can support your team.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
                >
                  <Github className="h-4 w-4" />
                  View GitHub
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
                >
                  <Mail className="h-4 w-4" />
                  Let's Talk
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </section>

          {/* Section: Education & Student Leadership */}
          <EducationSection />

          {/* Section: Comprehensive Tech Stack & AI Workflows */}
          <TechStackSection />

          {/* Engineering Case Study / Deep Dive */}
          <section>
            <PhilosophyCard />
          </section>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}

export default App;
