export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  website?: string;
  linkedin?: string;
}

export interface Experience {
  id: string;
  jobTitle: string;
  company: string;
  location?: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  location?: string;
  startDate: string;
  endDate: string;
  description?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  url?: string;
  highlights?: string[];
}

export type TemplateType = 'classic' | 'modern' | 'minimal';
export type FontFamily = 'serif' | 'sans-serif';

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
  projects: Project[];
}

export interface ResumeConfig {
  template: TemplateType;
  accentColor: string;
  fontFamily: FontFamily;
}

export interface ResumeStore extends ResumeData, ResumeConfig {}
