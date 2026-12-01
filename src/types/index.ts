export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  metrics?: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  highlight?: string;
  role?: string;
  category?: 'professional' | 'college' | 'personal';
  thumbnailUrl?: string;
  challengeSolved?: string;
  liveBrandLinks?: { name: string; url: string; code: string }[];
  caseStudy?: {
    summary: string;
    keyAchievements: string[];
    technicalHighlights: string[];
    roleBreakdown: string;
  };
}

export interface EducationItem {
  institution: string;
  degree: string;
  graduatedYear: string;
  period?: string;
  logo: string;
  location?: string;
  badge?: string;
  highlights?: string[];
}

export interface Certification {
  title: string;
  platform: string;
  credentialUrl: string;
  courseUrl?: string;
}

export interface OrganizationItem {
  name: string;
  role: string;
  period?: string;
  logo: string;
  highlights?: string[];
}

export interface SkillCategory {
  category: string;
  description?: string;
  skills: {
    name: string;
    level?: string;
    icon?: string;
    detail?: string;
  }[];
}

export interface SocialLink {
  platform: string;
  url: string;
  username: string;
  icon: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    title: string;
    headline: string;
    shortBio: string;
    location: string;
    timezone: string;
    status: {
      isAvailable: boolean;
      text: string;
    };
    avatarUrl?: string;
    resumeUrl: string;
  };
  experience: {
    title: string;
    period: string;
    summary: string;
    note: string;
  };
  nowPlayingOrDoing: {
    type: 'spotify' | 'coding' | 'learning';
    title: string;
    subtitle: string;
    details: string;
    link?: string;
  };
  projects: Project[];
  certifications: Certification[];
  education: EducationItem[];
  organizations: OrganizationItem[];
  skills: SkillCategory[];
  socials: SocialLink[];
  hardestBug: {
    title: string;
    problem: string;
    solution: string;
    impact: string;
  };
}
