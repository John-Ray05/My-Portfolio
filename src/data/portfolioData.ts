import { PortfolioData } from '../types';

/**
 * PORTFOLIO DATA CONFIGURATION
 * ------------------------------------------------------------------
 * Centralized, typed portfolio data containing genuine production,
 * NPM package architecture, and lead capstone project achievements.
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
      description: "Interactive 2D/3D uniform customizer with real-time roster configuration, vector artwork placement, and automated PDF production specs.",
      metrics: "9 US Apparel Brands • Sub-second 2D/3D Render",
      tags: ["Vue 3", "Inertia.js", "Laravel", "TypeScript", "HTML5 Canvas", "AWS S3"],
      featured: true,
      role: "Frontend Developer & Frontend API (Backend)",
      category: "professional",
      thumbnailUrl: "/projects/customizer-core.jpg",
      challengeSolved: "Engineered reusable offscreen canvas buffers to cut peak memory by 55% during multi-roster PDF exports.",
      caseStudy: {
        summary: "The Core Customizer is the central multi-tenant engine for 9 US sports uniform brands, allowing sports teams, schools, and leagues to design custom uniforms with dynamic colorways, typography, and fabric textures in real time.",
        keyAchievements: [
          "Serves 9 major US sports apparel brands with a single unified codebase.",
          "Generates high-resolution production-ready PDF tech packs directly from client canvas layers.",
          "Architected Laravel REST API endpoints for design saves, team rosters, and AWS S3 asset uploads.",
        ],
        technicalHighlights: [
          "Integrated Inertia.js with Vue 3 to combine SPA responsiveness with server-driven routing.",
          "Optimized heavy vector and canvas rendering with client-side image compression before S3 storage.",
          "Built secure REST authentication via Laravel Passport and Sanctum.",
        ],
        roleBreakdown: "Contributed as core Frontend Developer and implemented backend Frontend API services in Laravel.",
      },
    },
    {
      id: "qstrike-builder",
      title: "Qstrike Builder & Monorepo Engine",
      tagline: "Modular uniform rendering engine distributed via GitHub Packages",
      description: "Lerna monorepo maintaining core rendering libraries (@qstrike/builder, uniform, material) published to GitHub Packages across staging and production.",
      metrics: "6+ Published NPM Packages • Automated CI/CD",
      tags: ["TypeScript", "Lerna Monorepo", "NPM Registry", "Webpack/Vite", "Canvas"],
      featured: false,
      role: "Frontend Developer & NPM Package Maintainer",
      category: "professional",
      thumbnailUrl: "/projects/qstrike-builder.png",
      challengeSolved: "Standardized multi-environment NPM package releases with independent semantic versioning.",
      caseStudy: {
        summary: "An internal core engine built as a modular Lerna monorepo that encapsulates fabric materials, sport trims, typography engines, and rendering logic into consumable NPM packages.",
        keyAchievements: [
          "Published and version-managed 6+ modular NPM packages to GitHub Packages registry.",
          "Separated core builder logic from brand-specific UI modules, speeding up feature rollouts across 4 environments.",
          "Implemented strict TypeScript typing across all package interfaces to prevent runtime breaks.",
        ],
        technicalHighlights: [
          "Lerna independent versioning workflows with automated build and packaging scripts.",
          "Modular architecture: @qstrike/sport, @qstrike/uniform, @qstrike/material, and @qstrike/utilities.",
          "Custom WebFontLoader integration for instant typography rendering on fabric textures.",
        ],
        roleBreakdown: "Frontend Developer managing package builds, TypeScript definitions, and deployment releases.",
      },
    },
    {
      id: "bims-v2",
      title: "BIMS-V2: E-Governance & Resident Portal",
      tagline: "Barangay Information Management System with GIS Mapping & QR Verification",
      description: "Full-stack e-governance platform featuring resident profiling, blotter records, 2FA security, GIS mapping, and automated official document issuance.",
      metrics: "Capstone Leader • 100% Automated Clearance Issuance",
      tags: ["Laravel 10", "PHP 8.1", "MySQL", "Tailwind CSS", "Alpine.js", "QR Codes", "Google Maps GIS"],
      featured: false,
      role: "Capstone Leader & Full-Stack Lead Developer",
      category: "college",
      githubUrl: "https://gitlab.com/brgyis/abram",
      thumbnailUrl: "/projects/bims-v2.png",
      challengeSolved: "Implemented anti-tamper QR code verification on TCPDF certificates to prevent forgery of official barangay documents.",
      caseStudy: {
        summary: "BIMS-V2 modernized community record management, replacing paper logs with a secure digital database for resident census data, dispute blotters, and automated certificate processing.",
        keyAchievements: [
          "Led development team from requirement analysis and database design through to successful production deployment.",
          "Cut certificate issuance time from days to under 5 minutes with automated PDF and QR generation.",
          "Integrated Google Maps GIS for visual household distribution and demographic tracking.",
        ],
        technicalHighlights: [
          "Built on Laravel 10 and PHP 8.1 with MySQL relational schema and Eloquent ORM.",
          "Implemented Google 2-Factor Authentication (2FA) and role-based permissions for staff security.",
          "Interactive datatables with real-time filtering and automated backup scheduling.",
        ],
        roleBreakdown: "Capstone Project Leader & Full-Stack Lead Developer handling database design, backend, and deployment.",
      },
    },
    {
      id: "uniform-picker",
      title: "Uniform Style & Cut Picker (@qstrike/picker)",
      tagline: "Micro-frontend component library with dual ESM/UMD exports",
      description: "Standalone Vue 3 and Pinia component library for sport style discovery, bundled via Vite library mode with automated TypeScript declarations.",
      metrics: "Dual ESM/UMD Bundles • Zero Brand Coupling",
      tags: ["Vue 3", "Pinia", "Vite Library Mode", "Preline UI", "TypeScript"],
      featured: false,
      role: "Frontend Developer",
      category: "professional",
      thumbnailUrl: "/projects/uniform-picker.png",
      challengeSolved: "Extracted uniform discovery into a headless, tree-shakeable micro-frontend to enable 1-line embedding across brands.",
      caseStudy: {
        summary: "A plug-and-play uniform category and style picker component designed to be embedded into any brand storefront or customizer flow without CSS bleeding or framework conflicts.",
        keyAchievements: [
          "Engineered as a standalone npm library with dual ESM and UMD outputs for broad compatibility.",
          "Decoupled filtering and selection logic from the heavy 3D rendering pipeline.",
          "Full TypeScript definition emitting (vue-tsc) with zero compile warnings.",
        ],
        technicalHighlights: [
          "State management using Pinia for predictable selections and history tracking.",
          "Vite library mode with `vite-plugin-lib-inject-css` for scoped component styling.",
          "Preline UI utility components customized for responsive touch devices.",
        ],
        roleBreakdown: "Sole developer on component packaging, build pipeline, and integration docs.",
      },
    },
    {
      id: "deskko",
      title: "Deskko: Hotdesking Booking System",
      tagline: "Collaborative workstation reservation web application",
      description: "Interactive desk booking interface with calendar date picking, office floorplan seat selection, and client-side form validation.",
      metrics: "0 Booking Conflicts • Real-Time Floorplan Picking",
      tags: ["React 18", "Material UI (MUI v5)", "Vite", "Formik", "Yup", "Axios"],
      featured: false,
      role: "Frontend Developer",
      category: "college",
      thumbnailUrl: "/projects/deskko.jpg",
      challengeSolved: "Constructed dynamic date-range conflict detection in Formik to prevent double-booking of shared office desks.",
      caseStudy: {
        summary: "Deskko was created to solve hybrid office workspace friction, allowing employees to view office layouts, check seat availability, and book desks for specified timeframes.",
        keyAchievements: [
          "Interactive calendar and seat map allowing 1-click workspace reservations.",
          "Validated booking requests with Formik and Yup before transmitting to the REST backend.",
          "Responsive layout styled with Material UI (MUI v5) components.",
        ],
        technicalHighlights: [
          "React 18 with modern hooks for seat selection state management.",
          "Integration with MUI X Date Pickers for smooth appointment scheduling.",
          "Axios interceptors for structured API communication and error handling.",
        ],
        roleBreakdown: "Frontend developer responsible for booking forms, calendar integration, and UI responsiveness.",
      },
    },
    {
      id: "finding-dormie",
      title: "Finding Dormie: Student Housing Locator",
      tagline: "Cross-platform mobile application for campus dormitory discovery",
      description: "Mobile application enabling students to locate, filter, and inspect verified student boarding houses with GPS navigation and photo previews.",
      metrics: "Interactive GPS Mapping • Offline-First Caching",
      tags: ["React Native", "Expo SDK 48", "React Native Maps", "Geolocation", "Axios"],
      featured: false,
      role: "Frontend & Mobile Developer",
      category: "college",
      thumbnailUrl: "/projects/finding-dormie.jpg",
      challengeSolved: "Optimized mobile map marker clustering and geolocation querying for smooth scrolling on low-end smartphones.",
      caseStudy: {
        summary: "Finding Dormie addressed student housing challenges around university campuses by giving students a reliable directory of inspected dormitories with prices, amenities, and location pins.",
        keyAchievements: [
          "Cross-platform mobile application built on React Native and Expo.",
          "Interactive map view showing nearby dorms with real-time GPS distance calculation.",
          "Dormitory profiles with photo galleries, verified landlord contacts, and price filters.",
        ],
        technicalHighlights: [
          "React Native Maps with custom map markers and callouts.",
          "AsyncStorage caching for offline viewing of saved dorm bookmarks.",
          "Expo Location integration for automatic distance sorting based on current user coordinates.",
        ],
        roleBreakdown: "Frontend mobile developer responsible for React Native navigation, map integration, and profile screens.",
      },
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
