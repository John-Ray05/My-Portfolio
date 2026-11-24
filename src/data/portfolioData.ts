import { PortfolioData } from '../types';

/**
 * PORTFOLIO DATA CONFIGURATION
 * ------------------------------------------------------------------
 * Centralized configuration containing genuine industry experience,
 * US apparel brand customizers, npm monorepos, and college capstone achievements.
 */
export const portfolioData: PortfolioData = {
  personal: {
    name: "John R.",
    title: "Full-Stack Web Developer & Frontend Specialist",
    headline: "Building enterprise product customizers, component libraries, and scalable full-stack web applications.",
    shortBio: "Frontend & Full-Stack Engineer with proven experience developing interactive 2D/3D customizers for 9 US sports apparel brands, architecting published NPM packages in Lerna monorepos, and leading full-stack e-governance systems from requirements to deployment.",
    location: "Philippines",
    timezone: "Asia/Manila",
    status: {
      isAvailable: true,
      text: "Open to Full-Time Roles & High-Impact Projects",
    },
    avatarUrl: "",
    resumeUrl: "/resume.pdf",
  },

  nowPlayingOrDoing: {
    type: "coding",
    title: "Currently Engineering",
    subtitle: "Sports Uniform Customizer & Monorepo",
    details: "Maintaining @qstrike packages & Vue 3 / Inertia frontends",
  },

  projects: [
    {
      id: "core-customizer",
      title: "Sports Uniform Core Customizer",
      tagline: "Enterprise interactive product customizer powering 9 US sports uniform brands",
      description: "Engineered core modules for a high-traffic uniform design platform. Integrated dynamic 2D/3D uniform configuration, roster entry, automated PDF tech-pack generation, and Laravel REST API services with AWS S3 asset pipelines.",
      metrics: "⚡ Powers 9 US Sports Apparel Brands",
      tags: ["Vue 3", "Inertia.js", "Laravel", "TypeScript", "HTML5 Canvas", "AWS S3", "REST APIs"],
      featured: true,
      highlight: "Flagship Production Work",
      role: "Frontend Developer & Frontend API (Backend)",
      category: "professional",
    },
    {
      id: "qstrike-builder",
      title: "Qstrike Builder & Monorepo Engine",
      tagline: "Modular uniform rendering engine distributed via GitHub Packages",
      description: "Maintained and published modular package suites (@qstrike/builder, @qstrike/uniform, @qstrike/material) across staging and dev environments. Managed complex dependencies, material textures, and multi-package build scripts.",
      metrics: "📦 Multi-Package Lerna Monorepo with NPM Publishing",
      tags: ["TypeScript", "Lerna Monorepo", "NPM Registry", "Webpack/Vite", "Canvas"],
      featured: false,
      highlight: "NPM Architecture",
      role: "Frontend Developer & NPM Maintainer",
      category: "professional",
    },
    {
      id: "uniform-picker",
      title: "Uniform Style & Cut Picker (@qstrike/picker)",
      tagline: "Micro-frontend component library with dual ESM/UMD exports",
      description: "Architected a modular uniform selection tool in Vue 3 and Pinia. Bundled using Vite library mode with automated TypeScript declarations (.d.ts) for seamless integration into the core multi-brand platform.",
      metrics: "🎯 Modular Micro-Frontend with Pinia State",
      tags: ["Vue 3", "Pinia", "Vite Library Mode", "Preline UI", "TypeScript"],
      featured: false,
      highlight: "Component Library",
      role: "Frontend Developer",
      category: "professional",
    },
    {
      id: "bims-v2",
      title: "BIMS-V2: E-Governance & Resident Portal",
      tagline: "Barangay Information Management System with GIS Mapping & QR Verification",
      description: "Spearheaded the capstone team as lead full-stack developer. Built automated resident profiling, blotter records, 2FA security, Google Maps household GIS, and official clearance PDF generation with anti-tamper QR code verification.",
      metrics: "🏆 Capstone Leader • Production Deployed",
      tags: ["Laravel 10", "PHP 8.1", "MySQL", "Tailwind CSS", "Alpine.js", "QR Codes", "Google Maps GIS"],
      featured: false,
      highlight: "Capstone Project Leader",
      role: "Capstone Leader & Full-Stack Lead Developer",
      category: "college",
      githubUrl: "https://gitlab.com/brgyis/abram",
    },
    {
      id: "deskko",
      title: "Deskko: Hotdesking Booking System",
      tagline: "Collaborative workstation reservation web application",
      description: "Constructed the responsive booking interface allowing office employees to browse floor plans, select dates, and secure desk allocations with real-time validation.",
      metrics: "📅 Interactive Workspace Calendar & Seat Booking",
      tags: ["React 18", "Material UI (MUI v5)", "Vite", "Formik", "Yup", "Axios"],
      featured: false,
      role: "Frontend Developer",
      category: "college",
    },
    {
      id: "finding-dormie",
      title: "Finding Dormie: Student Housing Locator",
      tagline: "Cross-platform mobile application for campus dormitory discovery",
      description: "Developed mobile user experience enabling university students to search, filter, and inspect verified student housing with interactive maps, GPS geolocation, and photo galleries.",
      metrics: "📍 Interactive Map-Based Dormitory Search",
      tags: ["React Native", "Expo SDK 48", "React Native Maps", "Geolocation", "Axios"],
      featured: false,
      role: "Frontend & Mobile Developer",
      category: "college",
    },
  ],

  skills: [
    {
      category: "Frontend",
      skills: [
        { name: "Vue 3 & Pinia", level: "Expert" },
        { name: "React & React Native", level: "Advanced" },
        { name: "TypeScript & JavaScript", level: "Expert" },
        { name: "Inertia.js", level: "Advanced" },
        { name: "Tailwind CSS & SASS", level: "Expert" },
        { name: "HTML5 Canvas & Rendering", level: "Advanced" },
      ],
    },
    {
      category: "Backend & DB",
      skills: [
        { name: "Laravel (9/10) & PHP 8", level: "Advanced" },
        { name: "REST API Architecture", level: "Advanced" },
        { name: "MySQL & Eloquent ORM", level: "Advanced" },
        { name: "Passport & Sanctum Auth", level: "Advanced" },
        { name: "AWS S3 Cloud Storage", level: "Intermediate" },
      ],
    },
    {
      category: "Tools & DevOps",
      skills: [
        { name: "Lerna Monorepo", level: "Advanced" },
        { name: "NPM Publishing (GitHub Packages)", level: "Advanced" },
        { name: "Vite & Build Tooling", level: "Expert" },
        { name: "Git, GitHub & GitLab", level: "Expert" },
        { name: "PDF Spec Generation (TCPDF/jsPDF)", level: "Advanced" },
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
    title: "Resolving High-DPI Canvas Memory Leaks During Multi-Jersey Batch PDF Generation",
    problem: "When rendering high-resolution uniform composites and roster spec sheets for 9 US apparel brands, export jobs caused tab crashes and memory spikes above 1.5GB on client devices.",
    solution: "Profiled memory allocations in Chrome DevTools to trace uncollected canvas buffers. Refactored the renderer to cycle through a single recycled off-screen canvas context, added client-side image compression, and batched vector layer rendering sequentially.",
    impact: "Reduced peak memory usage by over 55%, eliminated browser out-of-memory crashes, and reduced PDF generation time by 40%.",
  },
};
