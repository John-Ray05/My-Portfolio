import { PortfolioData } from '../types';

const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

/**
 * PORTFOLIO DATA CONFIGURATION
 * ------------------------------------------------------------------
 * Centralized, typed portfolio data containing genuine production,
 * NPM package architecture, live US apparel brand links, and capstone achievements.
 */
export const portfolioData: PortfolioData = {
  personal: {
    name: "John Ray Siglos",
    title: "Full-Stack Web Developer & Frontend Specialist",
    headline: "Building enterprise product customizers, component libraries, and scalable full-stack web applications.",
    shortBio: "Full-Stack Web Developer with proven industry experience delivering 2D/3D customizers for 9 US sports apparel brands. Absorbed from intern to full-time engineer before college graduation, bringing a rare hybrid of technical engineering velocity, student leadership, and creative design direction.",
    location: "Manila, Philippines",
    timezone: "Asia/Manila",
    status: {
      isAvailable: true,
      text: "Open to Full-Time Remote / Hybrid",
    },
    avatarUrl: "",
    resumeUrl: asset("/resume.pdf"),
  },

  milestone: {
    badge: "Career Fast-Track",
    headline: "Absorbed as Full-Time Software Developer Prior to College Graduation",
    hiredDate: "July 1, 2024",
    graduationDate: "July 20, 2024 (BSIS)",
    orgRole: "AIM (Association of ICT Majors)",
    capstoneRole: "Capstone Leader & Lead Developer (BIMS-V2)",
    takeaway: "Demonstrated early technical velocity by earning full-time absorption from an internship nearly a month before graduation while serving as Department Head of Creatives.",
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
      description: "Interactive 2D/3D uniform customizer with real-time roster configuration, brand-manager impersonation, co-browsing, and legacy order data migration.",
      metrics: "100K+ Designs Quarterly • 9 US Apparel Brands",
      tags: ["Vue 3", "Inertia.js", "Laravel", "TypeScript", "PixiJS", "HTML5 Canvas", "AWS S3", "AWS DMS"],
      featured: true,
      role: "Frontend Developer & Frontend API (Backend)",
      category: "professional",
      liveUrl: "https://customizer.riddell.com/",
      thumbnailUrl: asset("/projects/customizer-core.jpg"),
      challengeSolved: "Migrated 100K+ legacy orders via AWS DMS with indexed search for instant US reordering; resolved high-DPI canvas memory spikes.",
      liveBrandLinks: [
        { name: "Riddell", url: "https://customizer.riddell.com/", code: "RDL" },
        { name: "Perfect Game", url: "https://www.pguniforms.com/", code: "PFG" },
        { name: "Legends Team", url: "https://custom.legendsteam.com/", code: "LEG" },
        { name: "Game One", url: "https://gameoneuniformdesigner.com/", code: "GM1" },
        { name: "Prolook Sports", url: "https://customizer.prolook.com/", code: "PLS" },
        { name: "Baden Sports", url: "https://badenuniforms.com/", code: "BDN" },
        { name: "Axe Uniforms", url: "https://axeuniforms.com/", code: "AXE" },
        { name: "Alli Team", url: "https://alliteamuniforms.com/", code: "ALLI" },
        { name: "PL Quickturn Promo", url: "https://qtp.prolook.com/", code: "QTP" },
      ],
      caseStudy: {
        summary: "The Core Customizer is the central multi-tenant engine powering 9 major US sports apparel brands (including Riddell and Perfect Game). It processes hundreds of thousands of custom team uniform designs every quarter with dynamic 2D/3D canvas rendering, team roster management, and production-ready PDF tech pack exports.",
        keyAchievements: [
          "Handles 100,000+ custom designs quarterly across 9 active US sports apparel brands.",
          "Migrated hundreds of thousands of legacy order records into the new system via AWS/Azure DMS with custom database indexing, allowing US sales teams to seamlessly reorder legacy uniforms.",
          "Implemented granular Managerial Access using Laravel Impersonation, enabling individual Brand Managers to oversee all team accounts within their brand without credential sharing.",
          "Integrated real-time Co-browse sessions and Google Analytics tracking for monitoring website traffic, conversions, and customer drop-off points.",
        ],
        technicalHighlights: [
          "Integrated Inertia.js with Vue 3 to combine SPA responsiveness with server-driven routing and state.",
          "Optimized heavy vector text, fabric patterns, and canvas layers using offscreen buffers to prevent browser memory leaks.",
          "Engineered complex SQL indexing queries that slashed legacy order lookup times for high-volume accounts.",
        ],
        roleBreakdown: "Frontend Developer responsible for customizer interface modules and Laravel REST API backend endpoints for authentication, impersonation, and order persistence.",
      },
    },
    {
      id: "qstrike-builder",
      title: "Qstrike Builder Engine & Monorepo",
      tagline: "Core uniform rendering engine installed across all customizer frontends, backends, and picker modules",
      description: "Monorepo rendering engine responsible for uniform layer composition, vector artwork placement, fabric textures, and dynamic typography across all 9 brands.",
      metrics: "Core Engine for 9 Brands • 100% of Uniform Builds",
      tags: ["TypeScript", "PixiJS", "Lerna Monorepo", "NPM Registry", "Webpack/Vite", "Canvas", "SRE"],
      featured: false,
      role: "Frontend Developer & SRE Resolver",
      category: "professional",
      thumbnailUrl: asset("/projects/qstrike-builder.png"),
      challengeSolved: "Resolved numerous critical SRE rendering incidents affecting font stroke geometry, curved text warping, and dynamic typography behaviors on sport fabric layers.",
      caseStudy: {
        summary: "Qstrike Builder is the fundamental rendering engine installed across all brand customizers, backend services, and picker tools. Every single uniform design created across the 9 apparel brands flows directly through this engine to compute layers, color patterns, trims, and text placements.",
        keyAchievements: [
          "Single source of truth powering 100% of uniform rendering logic across 9 US brand portals.",
          "Resolved numerous high-priority Site Reliability Engineering (SRE) incidents involving complex font stroke mathematics and vector text distortion.",
          "Published and version-controlled as internal packages via GitHub Packages registry across development, staging, and production.",
        ],
        technicalHighlights: [
          "Lerna monorepo organizing modular packages: @qstrike/builder, @qstrike/uniform, @qstrike/sport, and @qstrike/material.",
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
      githubUrl: "https://gitlab.com/brgyis/abram",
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
      title: "Uniform Style & Cut Picker (@qstrike/picker)",
      tagline: "Micro-frontend component library with dual ESM/UMD exports",
      description: "Standalone Vue 3 and Pinia component library for sport style discovery, bundled via Vite library mode with automated TypeScript declarations.",
      metrics: "Dual ESM/UMD Module • Zero Brand Coupling",
      tags: ["Vue 3", "Pinia", "Vite Library Mode", "Preline UI", "TypeScript"],
      featured: false,
      role: "Frontend Developer",
      category: "professional",
      thumbnailUrl: asset("/projects/uniform-picker.png"),
      challengeSolved: "Decoupled category discovery and uniform style filtering from the heavy 3D customizer into an independent, reusable micro-frontend.",
      caseStudy: {
        summary: "The Uniform Picker is an embeddable component module created to streamline uniform browsing before entering the customizer. It allows users to filter by sport, gender, cut, and sleeve style, seamlessly passing selections into the 3D builder.",
        keyAchievements: [
          "Engineered as a lightweight, framework-agnostic npm package with dual ESM and UMD outputs.",
          "Integrated directly into Core Customizer storefronts for 9 US apparel brands.",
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
      metrics: "Interactive Seat Booking • 0 Booking Conflicts",
      tags: ["React 18", "Material UI (MUI v5)", "Vite", "Formik", "Yup", "Axios"],
      featured: false,
      role: "Frontend Developer",
      category: "college",
      thumbnailUrl: asset("/projects/deskko.jpg"),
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
      thumbnailUrl: asset("/projects/finding-dormie.jpg"),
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
        "Absorbed as Full-Time Software Developer (July 1, 2024) prior to college graduation (July 20, 2024)",
        "Focused on enterprise information systems, web architectures, and database engineering",
      ],
    },
    {
      institution: "Asian Institute of Computer Studies (AICS)",
      degree: "Senior High School – Information and Communications Technology (ICT)",
      graduatedYear: "2019",
      period: "2017 – 2019",
      location: "Philippines",
      logo: asset("/education/aics.jpg"),
      badge: "Senior High • ICT (2019)",
      highlights: [
        "Technical-Vocational-Livelihood (TVL) track specializing in ICT and computer programming",
        "Formed the early foundation for software logic, object-oriented concepts, and web fundamentals",
      ],
    },
  ],

  organizations: [
    {
      name: "Association of Computer Majors (AIM)",
      role: "Department Head of Creatives",
      period: "College Leadership Term",
      logo: asset("/education/aim.jpg"),
      highlights: [
        "Led and managed the Creative Department, directing UI/UX visual design, branding, and event marketing assets",
        "Spearheaded technical workshops and computer science department initiatives",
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
        { name: "TypeScript", level: "Expert", detail: "Strict typing, generics, .d.ts emission" },
        { name: "Inertia.js", level: "Advanced", detail: "Server-driven monolithic SPAs" },
        { name: "Tailwind CSS", level: "Expert", detail: "Utility-first design & custom animations" },
        { name: "PixiJS", detail: "WebGL 2D rendering engine powering builder monorepo & customizers" },
        { name: "HTML5 Canvas", level: "Advanced", detail: "2D/3D customizer composite rendering" },
        { name: "SASS / SCSS", level: "Advanced", detail: "Modular stylesheets & mixins" },
      ],
    },
    {
      category: "Backend & DB",
      description: "High-throughput APIs, authentication, and relational data architecture",
      skills: [
        { name: "Laravel (9/10)", level: "Advanced", detail: "REST APIs, Service Architecture & Impersonation" },
        { name: "PHP 8", level: "Advanced", detail: "Object-oriented design & strict typing" },
        { name: "MySQL", level: "Advanced", detail: "Schema design & complex index query optimization" },
        { name: "AWS S3 & DMS", level: "Intermediate", detail: "Cloud storage & Database Migration Service" },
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
      ],
    },
    {
      category: "Testing & DevOps Tools",
      description: "Local containerization, API verification, database query inspection & email delivery testing",
      skills: [
        { name: "Docker Desktop", detail: "Containerized local environments & multi-service stack orchestration" },
        { name: "Postman", detail: "REST API contract testing, endpoint verification & collection mocking" },
        { name: "phpMyAdmin", detail: "Visual SQL query analysis, index tuning & database administration" },
        { name: "Mailtrap", detail: "Transactional single-sent email sandboxing & template verification" },
        { name: "Gmail Integration", detail: "Automated bulk email delivery pipelines & SMTP event triggers" },
      ],
    },
    {
      category: "Agile & Project Management",
      description: "Agile sprints, issue lifecycle management, backlog grooming & team collaboration",
      skills: [
        { name: "Jira", detail: "Agile sprint management, bug ticket tracking & cross-functional workflows" },
        { name: "Trello", detail: "Kanban board task pipelines & visual backlog prioritization" },
      ],
    },
    {
      category: "AI Assisted Dev",
      description: "Agentic coding and generative AI tools that multiply developer velocity",
      skills: [
        { name: "Claude Code", level: "Advanced", detail: "Terminal-based agentic workflows & deep codebase refactoring" },
        { name: "OpenAI Codex", level: "Advanced", detail: "Automated synthesis, scaffolding & algorithmic generation" },
        { name: "Google Gemini", level: "Advanced", detail: "Multimodal reasoning & large-context architecture planning" },
      ],
    },
    {
      category: "Local AI & Models",
      description: "Offline, private, low-latency LLM orchestration and code intelligence",
      skills: [
        { name: "Ollama", level: "Advanced", detail: "Local LLM orchestration, model management & API endpoints" },
        { name: "Qwen Code", level: "Advanced", detail: "High-performance offline code generation & technical reasoning" },
      ],
    },
    {
      category: "IDEs & Environments",
      description: "Next-generation developer environments and AI-native coding setups",
      skills: [
        { name: "Cursor", level: "Expert", detail: "AI-native editing, codebase indexing & composer agent" },
        { name: "Google Antigravity", level: "Advanced", detail: "Multi-agent autonomous workspace & skill workflows" },
        { name: "VS Code", level: "Expert", detail: "Custom extensions, remote SSH, full-stack debugging" },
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
      platform: "GitHub Dev",
      url: "https://github.com/John-Ray-DEV",
      username: "John-Ray-DEV",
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
    problem: "When rendering high-resolution uniform composites and roster spec sheets for 9 US apparel brands, export jobs caused tab crashes and memory spikes above 1.5GB on client devices.",
    solution: "Profiled memory allocations in Chrome DevTools to trace uncollected canvas buffers. Refactored the renderer to cycle through a single recycled off-screen canvas context, added client-side image compression, and batched vector layer rendering sequentially.",
    impact: "Reduced peak memory usage by over 55%, eliminated browser out-of-memory crashes, and reduced PDF generation time by 40%.",
  },
};
