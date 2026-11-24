import { PortfolioData } from '../types';

/**
 * PORTFOLIO DATA CONFIGURATION
 * ------------------------------------------------------------------
 * You can customize all content, projects, skills, links, and status
 * directly in this file. When deployed on Vercel/Netlify, any commit
 * pushed to GitHub will update your portfolio automatically!
 */
export const portfolioData: PortfolioData = {
  personal: {
    name: "John R.",
    title: "Full-Stack Developer & UI Engineer",
    headline: "Crafting polished, high-performance web experiences with React, TypeScript & modern architectures.",
    shortBio: "Specializing in intuitive frontend engineering, clean system architecture, and delightful micro-interactions. Passionate about solving real-world friction with elegant code.",
    location: "Manila, Philippines",
    timezone: "Asia/Manila",
    status: {
      isAvailable: true,
      text: "Available for full-time roles & projects",
    },
    // You can replace this with a path to your own photo e.g. "/avatar.jpg" in public/
    avatarUrl: "",
    resumeUrl: "/resume.pdf", // Place your resume.pdf into the public/ folder
  },

  nowPlayingOrDoing: {
    type: "coding",
    title: "Currently Architecting",
    subtitle: "Realtime Analytics Dashboard",
    details: "Exploring SQLite edge replication & WebSockets",
  },

  projects: [
    {
      id: "project-1",
      title: "OmniTrack Analytics",
      tagline: "High-throughput telemetry and user event monitoring dashboard",
      description: "Architected a real-time event aggregation dashboard with sub-second visual query reporting and automated alert dispatching.",
      metrics: "⚡ 45% faster query latency",
      tags: ["React", "TypeScript", "Tailwind CSS", "Node.js", "WebSockets"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example/omnitrack",
      featured: true,
      highlight: "Flagship Project",
    },
    {
      id: "project-2",
      title: "SyncFlow Kanban",
      tagline: "Collaborative project management board with offline-first sync",
      description: "Engineered a fluid drag-and-drop workflow system with optimistic UI updates and local SQLite persistence for instant response times.",
      metrics: "📦 0ms UI lag with optimistic state",
      tags: ["React", "TypeScript", "Tailwind CSS", "SQLite", "Zustand"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example/syncflow",
      featured: false,
      highlight: "Offline-First",
    },
    {
      id: "project-3",
      title: "DevPulse CLI & API",
      tagline: "Developer productivity tool for automated changelog & pull request reviews",
      description: "Built a CLI that parses Git diffs and formats standardized release notes with automated test coverage assertions.",
      metrics: "🚀 10x faster release summaries",
      tags: ["TypeScript", "Node.js", "REST API", "Git Automation"],
      githubUrl: "https://github.com/example/devpulse",
      featured: false,
    },
  ],

  skills: [
    {
      category: "Frontend",
      skills: [
        { name: "React 18/19", level: "Expert" },
        { name: "TypeScript", level: "Advanced" },
        { name: "Tailwind CSS", level: "Expert" },
        { name: "Next.js", level: "Advanced" },
        { name: "HTML5 / CSS3", level: "Expert" },
      ],
    },
    {
      category: "Backend & DB",
      skills: [
        { name: "Node.js", level: "Advanced" },
        { name: "Express", level: "Advanced" },
        { name: "SQLite / PostgreSQL", level: "Intermediate" },
        { name: "REST APIs", level: "Advanced" },
      ],
    },
    {
      category: "Tools & DevOps",
      skills: [
        { name: "Git & GitHub", level: "Advanced" },
        { name: "Vite", level: "Expert" },
        { name: "Vercel / Netlify", level: "Advanced" },
        { name: "Figma / UI Design", level: "Intermediate" },
      ],
    },
  ],

  socials: [
    {
      platform: "GitHub",
      url: "https://github.com",
      username: "github.com/johnr",
      icon: "Github",
    },
    {
      platform: "LinkedIn",
      url: "https://linkedin.com",
      username: "linkedin.com/in/johnr",
      icon: "Linkedin",
    },
    {
      platform: "Email",
      url: "mailto:john@example.com",
      username: "john@example.com",
      icon: "Mail",
    },
  ],

  hardestBug: {
    title: "Diagnosing a 400ms Memory Leak & Re-render Loop",
    problem: "A high-frequency dashboard widget was repeatedly dropping frames due to deep object allocations inside an unmemoized websocket callback stream.",
    solution: "Used Chrome DevTools heap profiling to isolate detached DOM nodes and refactored the streaming listener to batch updates through an immutable ring buffer.",
    impact: "Cut idle CPU usage by 60% and maintained a rock-solid 60 FPS under continuous 1,000 evt/sec load.",
  },
};
