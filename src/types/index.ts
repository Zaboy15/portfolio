export interface WorkExperience {
  id: string;
  company: string;
  companyDesc: string;
  role: string;
  period: string;
  highlights: string[];
  tags: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  metrics?: string;
  link?: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  summary: string;
  email: string;
  phone: string;
  linkedin: string;
  cvPath: string;
}
