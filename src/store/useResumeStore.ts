import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  ResumeStore,
  PersonalInfo,
  Experience,
  Education,
  Project,
  TemplateType,
  FontFamily,
} from '@/types/resume';

const initialPersonalInfo: PersonalInfo = {
  fullName: '',
  email: '',
  phone: '',
  location: '',
  website: '',
  linkedin: '',
};

const initialResumeData = {
  personalInfo: initialPersonalInfo,
  summary: '',
  experience: [] as Experience[],
  education: [] as Education[],
  skills: [] as string[],
  projects: [] as Project[],
};

const initialConfig = {
  template: 'classic' as TemplateType,
  accentColor: '#2563eb',
  fontFamily: 'sans-serif' as FontFamily,
};

function generateId() {
  return crypto.randomUUID();
}

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set) => ({
      ...initialResumeData,
      ...initialConfig,

      updatePersonalInfo: (updates: Partial<PersonalInfo>) =>
        set((state) => ({
          personalInfo: { ...state.personalInfo, ...updates },
        })),

      updateSummary: (summary: string) => set({ summary }),

      addExperience: () =>
        set((state) => ({
          experience: [
            ...state.experience,
            {
              id: generateId(),
              jobTitle: '',
              company: '',
              location: '',
              startDate: '',
              endDate: '',
              current: false,
              description: '',
            },
          ],
        })),

      updateExperience: (id: string, updates: Partial<Experience>) =>
        set((state) => ({
          experience: state.experience.map((exp) =>
            exp.id === id ? { ...exp, ...updates } : exp
          ),
        })),

      removeExperience: (id: string) =>
        set((state) => ({
          experience: state.experience.filter((exp) => exp.id !== id),
        })),

      addEducation: () =>
        set((state) => ({
          education: [
            ...state.education,
            {
              id: generateId(),
              degree: '',
              school: '',
              location: '',
              startDate: '',
              endDate: '',
              description: '',
            },
          ],
        })),

      updateEducation: (id: string, updates: Partial<Education>) =>
        set((state) => ({
          education: state.education.map((edu) =>
            edu.id === id ? { ...edu, ...updates } : edu
          ),
        })),

      removeEducation: (id: string) =>
        set((state) => ({
          education: state.education.filter((edu) => edu.id !== id),
        })),

      updateSkills: (skills: string[]) => set({ skills }),

      addProject: () =>
        set((state) => ({
          projects: [
            ...state.projects,
            {
              id: generateId(),
              name: '',
              description: '',
              url: '',
              highlights: [],
            },
          ],
        })),

      updateProject: (id: string, updates: Partial<Project>) =>
        set((state) => ({
          projects: state.projects.map((proj) =>
            proj.id === id ? { ...proj, ...updates } : proj
          ),
        })),

      removeProject: (id: string) =>
        set((state) => ({
          projects: state.projects.filter((proj) => proj.id !== id),
        })),

      setTemplate: (template: TemplateType) => set({ template }),
      setAccentColor: (accentColor: string) => set({ accentColor }),
      setFontFamily: (fontFamily: FontFamily) => set({ fontFamily }),

      loadResume: (data: Partial<ResumeStore>) => set((state) => ({ ...state, ...data })),

      resetResume: () =>
        set({
          ...initialResumeData,
          ...initialConfig,
        }),
    }),
    {
      name: 'openresume-storage',
      partialize: (state) => ({
        personalInfo: state.personalInfo,
        summary: state.summary,
        experience: state.experience,
        education: state.education,
        skills: state.skills,
        projects: state.projects,
        template: state.template,
        accentColor: state.accentColor,
        fontFamily: state.fontFamily,
      }),
    }
  )
);
