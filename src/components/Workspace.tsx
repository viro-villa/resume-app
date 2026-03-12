import { Header } from '@/components/Header';
import { Header } from '@/components/Header';
import { EditorPanel } from '@/components/EditorPanel';
import { PreviewPanel } from '@/components/PreviewPanel';
import { CustomizationToolbar } from '@/components/CustomizationToolbar';

interface Props {
  onBack?: () => void;
}

export function Workspace({ onBack }: Props) {
  return (
    <div className="flex h-screen flex-col">
      <Header onBack={onBack} />
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <aside className="w-[400px] shrink-0 border-r border-border bg-background">
          <EditorPanel />
        </aside>
        <main className="min-w-0 flex-1">
          <PreviewPanel />
        </main>
      </div>
      <CustomizationToolbar />
    </div>
  );
}
