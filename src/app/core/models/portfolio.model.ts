export interface Project {
  id: string;
  title: string;
  category: 'web' | 'mobile' | 'desktop';
  description: string;
  longDescription: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;      // ← ضيف السطر ده
  imageGradient: string;
  featured: boolean;
}

export interface Skill {
  name: string;
  level: number;
  category: 'frontend' | 'mobile' | 'language' | 'tools' | 'database';
  icon: string;
}

export interface Experience {
  id: number;
  role: string;
  organization: string;
  period: string;
  type: 'work' | 'training' | 'education';
  description: string[];
  technologies: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  gpa: string;
  status: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}
