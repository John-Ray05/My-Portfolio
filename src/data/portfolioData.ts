import { PortfolioData } from '../types';

const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

/**
 * PORTFOLIO DATA CONFIGURATION
 * ------------------------------------------------------------------
 * Centralized, typed portfolio data containing production engineering
 * experience, component library architecture, and capstone achievements.
 */
export const portfolioData: PortfolioData = {
  personal: {
    name: "John Ray Siglos",
    title: "Full-Stack Engineer",
    headline: "2.5 years building production Vue/TypeScript + Laravel apps for US clients.",
    shortBio: "I build interactive product customizers, reusable component libraries, and Laravel APIs for a US sports equipment and apparel platform. My work spans rendering performance, multi-tenant access, and production PDF exports.",
    location: "Manila, Philippines",
    timezone: "Asia/Manila",
    status: {
      isAvailable: true,
      text: "Open to Full-Time Remote / Hybrid",
    },
    avatarUrl: "",
    resumeUrl: asset("/resume.pdf?v=6c8092dc22afd0e625387638a611a5f3e0f93fb2f49f4c59723a0c2b38430bc3"),
  },

  experience: {
    title: "Associate Software Engineer",
    period: "July 2024 - Present",
    summary: "Production Vue, TypeScript, and Laravel applications for a US sports equipment and apparel platform.",
    note: "Converted from intern to full-time developer before graduation in July 2024.",
  },

  nowPlayingOrDoing: {
    type: "coding",
    title: "Current Focus",
    subtitle: "Testing & AI-Assisted Workflows",
    details: "Deepening unit testing and AI-assisted refactoring workflows",
  },

  projects: [
    {
      id: "core-customizer",
      title: "Enterprise 2D Product Customizer",
      tagline: "Multi-tenant interactive product customizer for a major US sports equipment & apparel platform",
      description: "Interactive 2D uniform customizer with real-time roster configuration, role-based portal access, co-browsing, and high-throughput SQL search.",
      metrics: "Platform handling 100K+ designs/quarter • Multi-Tenant SaaS",
      tags: ["Vue 3", "Inertia.js", "Laravel", "TypeScript", "PixiJS", "HTML5 Canvas", "AWS S3"],
      featured: true,
      role: "Frontend + Laravel API",
      category: "professional",
      thumbnailUrl: asset("/projects/customizer-wireframe.svg"),
      challengeSolved: "Reduced peak canvas memory usage by 55% and PDF generation time by 40% through buffer reuse and sequential batch rendering.",
      caseStudy: {
        summary: "The Core Customizer is a multi-tenant web application powering interactive 2D product customization for a major US sports equipment and apparel platform. It handles high-volume custom team uniform designs every quarter with dynamic canvas rendering, team roster management, and production-ready PDF tech pack exports.",
        keyAchievements: [
          "Contributed to a platform handling 100K+ designs/quarter across multiple white-labeled storefront portals.",
          "Implemented granular role-based access control (RBAC) for multi-tenant managers to oversee team accounts securely.",
          "Engineered indexed SQL queries and cloud storage pipelines (AWS S3) to keep high-volume order lookups fast and reliable.",
          "Integrated real-time co-browse support sessions and analytics tracking for monitoring conversions and customer drop-off points.",
        ],
        technicalHighlights: [
          "Integrated Inertia.js with Vue 3 to combine SPA responsiveness with server-driven routing and state.",
          "Optimized heavy vector text, fabric patterns, and PixiJS/Canvas layers using recycled offscreen buffers to prevent browser memory leaks.",
          "Built Laravel REST API endpoints for authentication, tenant permissions, and order persistence.",
        ],
        roleBreakdown: "Frontend Developer responsible for customizer interface modules and Laravel REST API backend endpoints for authentication, tenant access control, and order persistence.",
      },
    },
    {
      id: "builder-monorepo",
      title: "Modular 2D Rendering Engine & Monorepo",
      tagline: "Core rendering engine shared across customizer frontends, backend services, and picker modules",
      description: "Monorepo rendering engine responsible for layer composition, vector artwork placement, fabric textures, and dynamic typography.",
      metrics: "Shared Core Engine • 100% of Customizer Builds",
      tags: ["TypeScript", "PixiJS", "Lerna Monorepo", "NPM Registry", "Webpack/Vite", "Canvas"],
      featured: false,
      role: "Frontend Developer & Rendering Engine Maintainer",
      category: "professional",
      thumbnailUrl: asset("/projects/qstrike-builder.png"),
      challengeSolved: "Resolved production rendering bugs affecting font stroke geometry, curved text warping, and dynamic typography behaviors on fabric layers.",
      caseStudy: {
        summary: "A modular rendering engine shared across customizer frontends, backend services, and embeddable picker tools. Every custom design flows through this engine to compute layers, color patterns, trims, and vector text placements.",
        keyAchievements: [
          "Single source of truth powering 100% of 2D rendering logic across multi-tenant customizer portals.",
          "Resolved production rendering bugs involving complex font stroke mathematics and vector text distortion.",
          "Published and version-controlled as internal scoped packages via private registry pipelines across development, staging, and production.",
        ],
        technicalHighlights: [
          "Lerna monorepo organizing modular internal packages for rendering, uniform templates, sport rules, and materials.",
          "Custom WebFontLoader and vector font stroke algorithms ensuring crisp typography rendering at high zoom levels.",
          "Cross-environment build pipelines maintaining deterministic package versions across multiple consuming apps.",
        ],
        roleBreakdown: "Frontend Developer and engine maintainer resolving production rendering bugs, maintaining TypeScript definitions, and overseeing package releases.",
      },
    },
    {
      id: "bims-v2",
      title: "BIMS-V2: Barangay E-Governance Portal",
      tagline: "Digital resident profiling, GIS household mapping & automated clearance issuance system",
      description: "Full-stack community management platform serving 4,000+ residents with instant document printing, anti-tamper QR code verification, and GIS mapping.",
      metrics: "4,000+ Residents • Instant Document Issuance",
      tags: ["Laravel 10", "PHP 8.1", "MySQL", "Tailwind CSS", "Alpine.js", "QR Codes", "Google Maps GIS"],
      featured: false,
      role: "Capstone Leader & Full-Stack Lead Developer",
      category: "college",
      githubUrl: "https://github.com/John-Ray05/BIMS_V2",
      thumbnailUrl: asset("/projects/bims-v2.png"),
      challengeSolved: "Digitized manual barangay workflows into automated, ready-to-print official certificates with QR code verification, eliminating days of administrative wait times.",
      caseStudy: {
        summary: "BIMS-V2 was developed as a comprehensive e-governance capstone project for a local barangay community of 4,000+ residents. It replaced slow, paper-based ledgers with a digitized database for resident profiling, dispute blotters, and on-demand certificate generation.",
        keyAchievements: [
          "Digitized records for 4,000+ barangay residents with secure role-based access control.",
          "Achieved instant, ready-to-print document issuance (Clearance, Indigency, Residency) with tailored requirements immediately after form completion.",
          "Led the project from initial community requirement gathering through development and successful on-site deployment.",
        ],
        technicalHighlights: [
          "Developed using Laravel 10, PHP 8.1, MySQL, Tailwind CSS, Alpine.js, and Livewire/Jetstream.",
          "Embedded anti-tamper QR code verification on PDF certificates via BaconQRCode and TCPDF.",
          "Integrated Google Maps GIS API for geographical mapping of resident households and demographic zones.",
        ],
        roleBreakdown: "Capstone Team Leader & Full-Stack Developer directing architecture, database schema, backend API, and live system deployment.",
      },
    },
    {
      id: "uniform-picker",
      title: "Uniform Style & Cut Picker (Micro-Frontend Library)",
      tagline: "Embeddable component library with dual ESM/UMD exports",
      description: "Standalone Vue 3 and Pinia component library for sport style discovery, bundled via Vite library mode with automated TypeScript declarations.",
      metrics: "Dual ESM/UMD Module • Zero Host Coupling",
      tags: ["Vue 3", "Pinia", "Vite Library Mode", "Preline UI", "TypeScript"],
      featured: false,
      role: "Frontend Developer",
      category: "professional",
      thumbnailUrl: asset("/projects/uniform-picker.png"),
      challengeSolved: "Decoupled category discovery and style filtering from the 2D customizer into an independent, reusable micro-frontend.",
      caseStudy: {
        summary: "An embeddable component module created to streamline product browsing before entering the customizer. It allows users to filter by sport, gender, cut, and sleeve style, seamlessly passing selections into the 2D builder.",
        keyAchievements: [
          "Engineered as a lightweight, framework-agnostic npm package with dual ESM and UMD outputs.",
          "Integrated cleanly across multiple white-labeled storefront portals.",
          "Maintained complete TypeScript type definitions (.d.ts) for safe parent-app consumption.",
        ],
        technicalHighlights: [
          "Vue 3, Pinia for predictable selection state, and Preline UI utility classes.",
          "Vite library mode with CSS injection to prevent style bleed across host pages.",
          "Automated type checking with vue-tsc, ESLint, and Husky pre-commit hooks.",
        ],
        roleBreakdown: "Sole developer on library architecture, state management, packaging, and integration.",
      },
    },
    {
      id: "deskko",
      title: "Deskko: Hotdesking Booking System",
      tagline: "Collaborative workstation reservation web application",
      description: "Interactive desk booking interface with calendar date picking, office floorplan seat selection, and client-side form validation.",
      metrics: "Interactive Seat Booking",
      tags: ["React 18", "Material UI (MUI v5)", "Vite", "Formik", "Yup", "Axios"],
      featured: false,
      role: "Frontend Developer",
      category: "college",
      thumbnailUrl: asset("/projects/deskko.webp"),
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
      metrics: "GPS Navigation • Offline-First Caching",
      tags: ["React Native", "Expo SDK 48", "React Native Maps", "Geolocation", "Axios"],
      featured: false,
      role: "Frontend & Mobile Developer",
      category: "college",
      thumbnailUrl: asset("/projects/finding-dormie.webp"),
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
    {
      id: "movie-diary",
      title: "Movie Diary",
      tagline: "Angular movie watchlist with a local REST API",
      description: "Track films to watch, currently watching, and watched. Search your list, add movies, explore details, and archive entries through an Angular interface backed by JSON Server.",
      tags: ["Angular", "JSON Server", "REST API", "Jasmine", "Karma"],
      category: "personal",
      githubUrl: "https://github.com/John-Ray05/Movie-Diary-Full-Stack",
      caseStudy: {
        summary: "A personal Angular watchlist backed by a local JSON Server REST API, with unit tests for data operations and user-facing error handling.",
        keyAchievements: [],
        technicalHighlights: [
          "Jasmine/Karma service tests use Angular HTTP mocks to verify request failures and partial bulk archive results.",
          "Search tests cover title, genre, year, case normalization, and exclusion of archived movies.",
          "Form and bulk-selection tests cover validation, zero ratings, saved state, failure messages, and retries.",
        ],
        roleBreakdown: "Personal project covering Angular UI development, REST API integration, and unit testing.",
      },
    },
  ],

  certifications: [
    {
      title: "Master Full-Stack Web Development with Laravel & PHP",
      platform: "Coursera",
      credentialUrl: "https://coursera.org/share/f55bb3dcaf2c157592c1af0bbc0463bc",
      courseUrl: "https://www.coursera.org/learn/laravel-framework-and-php",
    },
    {
      title: "Building Web Applications with Angular",
      platform: "Coursera",
      credentialUrl: "https://coursera.org/share/0ce91a4a09a945f03328b446cf735a86",
    },
    {
      title: "Angular State Management and Testing",
      platform: "Coursera",
      credentialUrl: "https://coursera.org/share/8c16fddbac5ce9e9f29bb35031544faf",
    },
    {
      title: "Angular Forms and REST API Integration",
      platform: "Coursera",
      credentialUrl: "https://coursera.org/share/56cdebc9b9b5acbf8cd6ae37675e688b",
    },
    {
      title: "Introduction to Angular",
      platform: "Coursera",
      credentialUrl: "https://coursera.org/share/e01eab098819ddb278e085279b6836f2",
    },
  ],

  education: [
    {
      institution: "La Verdad Christian College, INC.",
      degree: "Bachelor of Science in Information Systems (BSIS)",
      graduatedYear: "2024",
      period: "2020 – 2024",
      location: "Apalit, Pampanga",
      logo: asset("/education/lvcc.jpg"),
      badge: "College • BSIS (2024)",
      highlights: [
        "Capstone Team Leader & Solo/Lead Full-Stack Developer for BIMS-V2 (E-Governance Portal)",
        "Focused on enterprise information systems, web architectures, and database engineering",
      ],
    },
  ],

  organizations: [
    {
      name: "Association of ICT Majors (AIM)",
      role: "Department Head of Creatives",
      period: "College Leadership Term",
      logo: asset("/education/aim.jpg"),
      highlights: [
        "Led and managed the Creative Department, directing UI/UX visual design, branding, and event marketing assets",
        "Organized technical workshops for Information Systems students",
        "Bridged creative visual design with technical engineering across student organization programs",
      ],
    },
  ],

  skills: [
    {
      category: "Frontend",
      description: "Responsive, reactive user interfaces and client-side rendering engines",
      skills: [
        { name: "Vue 3", level: "Expert", detail: "Composition API, reactive refs, script setup" },
        { name: "Pinia", level: "Expert", detail: "Modular store architecture & state persistence" },
        { name: "React & React Native", level: "Advanced", detail: "Hooks, Expo SDK 48, React Native Maps" },
        { name: "Angular", detail: "Movie Diary watchlist, forms, and REST API integration" },
        { name: "TypeScript", level: "Expert", detail: "Strict typing, generics, .d.ts emission" },
        { name: "Inertia.js", level: "Advanced", detail: "Server-driven monolithic SPAs" },
        { name: "Tailwind CSS", level: "Expert", detail: "Utility-first design & custom animations" },
        { name: "PixiJS", detail: "WebGL 2D rendering engine powering builder monorepo & customizers" },
        { name: "HTML5 Canvas", level: "Advanced", detail: "2D customizer composite rendering" },
        { name: "SASS / SCSS", level: "Advanced", detail: "Modular stylesheets & mixins" },
      ],
    },
    {
      category: "Backend & DB",
      description: "High-throughput APIs, authentication, and relational data architecture",
      skills: [
        { name: "Laravel (9/10)", level: "Advanced", detail: "REST APIs, Service Architecture & RBAC" },
        { name: "PHP 8", level: "Advanced", detail: "Object-oriented design & strict typing" },
        { name: "MySQL", level: "Advanced", detail: "Schema design & complex index query optimization" },
        { name: "AWS S3", level: "Intermediate", detail: "Cloud asset storage & media delivery" },
        { name: "Passport & Sanctum", level: "Advanced", detail: "OAuth2 authentication & token security" },
      ],
    },
    {
      category: "Tools & DevOps",
      description: "Build tooling, monorepo package orchestration, and version control",
      skills: [
        { name: "Lerna Monorepo", level: "Advanced", detail: "Independent versioning & bootstrapping" },
        { name: "NPM Publishing", level: "Advanced", detail: "GitHub Packages registry distribution" },
        { name: "Vite", level: "Expert", detail: "Library mode, HMR, custom rollup configs" },
        { name: "Git & GitHub", level: "Expert", detail: "Version control, branching & actions" },
        { name: "GitLab", level: "Advanced", detail: "CI/CD pipelines & self-hosted repos" },
        { name: "Docker", detail: "Containerized local development environments" },
      ],
    },
    {
      category: "Testing",
      description: "Angular unit tests in the Movie Diary personal project",
      skills: [
        { name: "Jasmine / Karma", detail: "Movie Diary: HTTP errors, archive failures, search filtering, and form validation" },
      ],
    },
  ],

  socials: [
    {
      platform: "GitHub",
      url: "https://github.com/John-Ray05",
      username: "John-Ray05",
      icon: "Github",
    },
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/john-ray-siglos/",
      username: "john-ray-siglos",
      icon: "Linkedin",
    },
    {
      platform: "Email",
      url: "mailto:johnraysiglos@gmail.com",
      username: "johnraysiglos@gmail.com",
      icon: "Mail",
    },
  ],

  hardestBug: {
    title: "Resolving High-DPI Canvas Memory Leaks During Multi-Jersey Batch PDF Generation",
    problem: "When rendering high-resolution uniform composites and roster spec sheets for a multi-brand US sports apparel platform, export jobs caused tab crashes and memory spikes above 1.5GB on client devices.",
    solution: "Profiled memory allocations in Chrome DevTools to trace uncollected canvas buffers. Refactored the renderer to cycle through a single recycled off-screen canvas context, added client-side image compression, and batched vector layer rendering sequentially.",
    impact: "Reduced peak memory usage by over 55%, eliminated browser out-of-memory crashes, and reduced PDF generation time by 40%.",
  },
};
