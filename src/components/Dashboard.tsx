import { Button } from '@/components/ui/button';
import { useResumeStore } from '@/store/useResumeStore';
import { FileUp, FileText } from 'lucide-react';
import { useRef } from 'react';

interface Props {
  onEnterWorkspace: () => void;
}

export function Dashboard({ onEnterWorkspace }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { loadResume, resetResume } = useResumeStore();

  const handleStartNew = () => {
    resetResume();
    onEnterWorkspace();
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        loadResume(data);
        onEnterWorkspace();
      } catch {
        alert('Invalid JSON file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-4xl font-bold tracking-tight text-foreground">
          OpenResume
        </h1>
        <p className="text-muted-foreground">
          Build, preview, and download your resume for free. No account required.
        </p>
      </div>
      <div className="flex flex-col gap-4 sm:flex-row">
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          className="hidden"
          onChange={handleImport}
        />
        <Button size="lg" onClick={handleStartNew} className="min-w-[200px]">
          <FileText className="size-5" />
          Start New Resume
        </Button>
        <Button
          variant="outline"
          size="lg"
          onClick={() => fileInputRef.current?.click()}
          className="min-w-[200px]"
        >
          <FileUp className="size-5" />
          Import JSON
        </Button>
      </div>
    </div>
  );
}
