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

export interface ResumeStore extends ResumeData, ResumeConfig {
  updatePersonalInfo: (updates: Partial<PersonalInfo>) => void;
  updateSummary: (summary: string) => void;
  addExperience: () => void;
  updateExperience: (id: string, updates: Partial<Experience>) => void;
  removeExperience: (id: string) => void;
  addEducation: () => void;
  updateEducation: (id: string, updates: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  updateSkills: (skills: string[]) => void;
  addProject: () => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  removeProject: (id: string) => void;
  setTemplate: (template: TemplateType) => void;
  setAccentColor: (accentColor: string) => void;
  setFontFamily: (fontFamily: FontFamily) => void;
  loadResume: (data: Partial<ResumeData & ResumeConfig>) => void;
  resetResume: () => void;
}
