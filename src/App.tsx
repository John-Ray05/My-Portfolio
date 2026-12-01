import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroCard } from './components/HeroCard';
import { ProjectCard } from './components/ProjectCard';
import { TechStackCard } from './components/TechStackCard';
import { StatusCard } from './components/StatusCard';
import { ResumeCard } from './components/ResumeCard';
import { ContactCard } from './components/ContactCard';
import { MilestoneCard } from './components/MilestoneCard';
import { EducationSection } from './components/EducationSection';
import { CertificationsSection } from './components/CertificationsSection';
import { TechStackSection } from './components/TechStackSection';
import { ContactSection } from './components/ContactSection';
import { CommandPalette } from './components/CommandPalette';
import { CaseStudyModal } from './components/CaseStudyModal';
import { Footer } from './components/Footer';
import { portfolioData } from './data/portfolioData';
import { Project } from './types';
import { Briefcase, GraduationCap, LayoutGrid } from 'lucide-react';

export function App() {
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | NonNullable<Project['category']>>('all');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem('theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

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
        <Navbar
          onOpenCommand={() => setIsCommandOpen(true)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        {/* Command Palette Modal */}
        <CommandPalette
          isOpen={isCommandOpen}
          onClose={() => setIsCommandOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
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

            {/* 3. Work Experience Card (2x1) */}
            <MilestoneCard />

            {/* 4. Tech Stack Card (1x1) */}
            <TechStackCard />

            {/* 5. Current Focus Card (1x1) */}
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
              <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-1 text-xs font-medium">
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
                <button
                  onClick={() => setActiveFilter('personal')}
                  aria-pressed={activeFilter === 'personal'}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition ${activeFilter === 'personal' ? 'bg-indigo-500/20 text-indigo-300 shadow-sm' : 'text-zinc-400 hover:text-white'}`}
                >
                  Personal ({portfolioData.projects.filter((p) => p.category === 'personal').length})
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
          </section>

          {/* Section: Education & Student Leadership */}
          <EducationSection />
          <CertificationsSection />

          {/* Section: Comprehensive Tech Stack & AI Workflows */}
          <TechStackSection />

          {/* Section: Contact & Social Profiles */}
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}

export default App;
