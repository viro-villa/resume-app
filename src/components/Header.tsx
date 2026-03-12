import { FileDown, FileUp, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useResumeStore } from '@/store/useResumeStore';
import { downloadResumePDF } from '@/components/DownloadPDFButton';
import { useRef } from 'react';

interface Props {
  onBack?: () => void;
}

export function Header({ onBack }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { loadResume } = useResumeStore();

  const handleExportJSON = () => {
    const data = useResumeStore.getState();
    const exportData = {
      personalInfo: data.personalInfo,
      summary: data.summary,
      experience: data.experience,
      education: data.education,
      skills: data.skills,
      projects: data.projects,
      template: data.template,
      accentColor: data.accentColor,
      fontFamily: data.fontFamily,
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'resume-config.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        loadResume(data);
      } catch {
        alert('Invalid JSON file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-background px-4">
      <div className="flex items-center gap-2">
        {onBack && (
          <Button variant="ghost" size="sm" onClick={onBack}>
            ← Back
          </Button>
        )}
        <span className="text-lg font-semibold tracking-tight text-foreground">
          OpenResume
        </span>
      </div>
      <div className="flex items-center gap-2">
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          className="hidden"
          onChange={handleImportJSON}
        />
        <Button
          variant="outline"
          size="sm"
          onClick={() => fileInputRef.current?.click()}
        >
          <FileUp className="size-4" />
          Import
        </Button>
        <Button variant="outline" size="sm" onClick={handleExportJSON}>
          <FileDown className="size-4" />
          Save Config
        </Button>
        <Button
          variant="default"
          size="sm"
          onClick={() => downloadResumePDF()}
        >
          <Download className="size-4" />
          Download PDF
        </Button>
      </div>
    </header>
  );
}
