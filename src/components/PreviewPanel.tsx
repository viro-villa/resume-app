import { PDFViewer } from '@react-pdf/renderer';
import { useResumeStore } from '@/store/useResumeStore';
import { ClassicTemplate } from '@/templates/ClassicTemplate';
import { ModernTemplate } from '@/templates/ModernTemplate';
import { MinimalTemplate } from '@/templates/MinimalTemplate';
const TEMPLATES = {
  classic: ClassicTemplate,
  modern: ModernTemplate,
  minimal: MinimalTemplate,
};

export function PreviewPanel() {
  const personalInfo = useResumeStore((s) => s.personalInfo);
  const summary = useResumeStore((s) => s.summary);
  const experience = useResumeStore((s) => s.experience);
  const education = useResumeStore((s) => s.education);
  const skills = useResumeStore((s) => s.skills);
  const projects = useResumeStore((s) => s.projects);
  const template = useResumeStore((s) => s.template);
  const accentColor = useResumeStore((s) => s.accentColor);
  const fontFamily = useResumeStore((s) => s.fontFamily);

  const config = { template, accentColor, fontFamily };
  const resumeData = {
    personalInfo,
    summary,
    experience,
    education,
    skills,
    projects,
  };
  const TemplateComponent = TEMPLATES[template];

  return (
    <div className="relative flex h-full flex-1 flex-col bg-muted/30">
      <PDFViewer
        width="100%"
        height="100%"
        showToolbar={true}
        className="min-h-0 flex-1"
      >
        <TemplateComponent data={resumeData} config={config} />
      </PDFViewer>
    </div>
  );
}
