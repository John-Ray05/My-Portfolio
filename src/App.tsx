import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroCard } from './components/HeroCard';
import { ProjectCard } from './components/ProjectCard';
import { TechStackCard } from './components/TechStackCard';
import { StatusCard } from './components/StatusCard';
import { ResumeCard } from './components/ResumeCard';
import { ContactCard } from './components/ContactCard';
import { PhilosophyCard } from './components/PhilosophyCard';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';
import { portfolioData } from './data/portfolioData';

export function App() {
  const [isCommandOpen, setIsCommandOpen] = useState(false);

  const flagshipProject = portfolioData.projects.find((p) => p.featured) || portfolioData.projects[0];
  const secondaryProjects = portfolioData.projects.filter((p) => p.id !== flagshipProject?.id);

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

        {/* Main Bento Grid Container */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
          {/* Section Anchor: Overview & Hero */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-5">
            {/* 1. Hero Identity Card (2x2 on Desktop) */}
            <HeroCard />

            {/* 2. Flagship Project (2x1) */}
            {flagshipProject && (
              <ProjectCard
                project={flagshipProject}
                className="md:col-span-2"
              />
            )}

            {/* 3. Tech Stack Card (1x1) */}
            <div id="stack" className="contents">
              <TechStackCard />
            </div>

            {/* 4. Live Focus / Activity Card (1x1) */}
            <StatusCard />

            {/* 5. Secondary Projects & Additional Tiles */}
            {secondaryProjects[0] && (
              <div id="projects" className="contents">
                <ProjectCard
                  project={secondaryProjects[0]}
                  className="md:col-span-2"
                />
              </div>
            )}

            {/* 6. Resume & CV Card (1x1) */}
            <ResumeCard />

            {/* 7. Quick Connect & Socials Card (1x1) */}
            <ContactCard />

            {/* 8. Extra Project (if present) */}
            {secondaryProjects[1] && (
              <ProjectCard
                project={secondaryProjects[1]}
                className="md:col-span-4"
              />
            )}

            {/* 9. Engineering Philosophy / "Hardest Bug Solved" (Full width 4-cols) */}
            <PhilosophyCard />
          </div>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}

export default App;
