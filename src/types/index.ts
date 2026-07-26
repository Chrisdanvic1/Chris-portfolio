export interface Project {
  id: string;
  title: string;
  description: string;
  features: string[];
  tech: string[];
  liveLink: string;
  githubLink: string;
  imageAlt: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  descriptionPoints: string[];
  techUsed?: string[];
}

export interface Skill {
  name: string;
  icon?: string; // Optional identifier for Lucide icons or simple styles
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: Skill[];
}
