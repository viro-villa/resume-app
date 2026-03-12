import { pdf } from '@react-pdf/renderer';
import { useResumeStore } from '@/store/useResumeStore';
import { ClassicTemplate } from '@/templates/ClassicTemplate';
import { ModernTemplate } from '@/templates/ModernTemplate';
import { MinimalTemplate } from '@/templates/MinimalTemplate';

const TEMPLATES = {
  classic: ClassicTemplate,
  modern: ModernTemplate,
  minimal: MinimalTemplate,
};

export async function downloadResumePDF() {
  const state = useResumeStore.getState();
  const TemplateComponent = TEMPLATES[state.template];
  const resumeData = {
    personalInfo: state.personalInfo,
    summary: state.summary,
    experience: state.experience,
    education: state.education,
    skills: state.skills,
    projects: state.projects,
  };
  const config = {
    template: state.template,
    accentColor: state.accentColor,
    fontFamily: state.fontFamily,
  };
  const doc = <TemplateComponent data={resumeData} config={config} />;
  const blob = await pdf(doc).toBlob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'resume.pdf';
  a.click();
  URL.revokeObjectURL(url);
}
