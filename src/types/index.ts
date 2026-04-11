export interface SkillGroup {
  category: string;
  icon: string;
  color: string;
  skills: string[];
}

export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  metrics: string[];
  type: string;
  featured: boolean;
  github: string;
  live: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  twitter: string;
  resumeUrl: string;
  availableForFreelance: boolean;
}

export interface SectionData {
  label: string;
  title: string;
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  skillGroups: SkillGroup[];
  projects: Project[];
  navLinks: { name: string; to: string }[];
  hero: {
    label: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scrollText: string;
  };
  about: SectionData & {
    paragraphs: string[];
    stats: { value: number; suffix?: string; prefix?: string; label: string }[];
  };
  skills: SectionData;
  projectsInfo: SectionData & {
    moreTitle: string;
  };
  contact: SectionData & {
    availabilityTrue: string;
    availabilityFalse: string;
  };
  footer: {
    copyright: string;
  };
}
