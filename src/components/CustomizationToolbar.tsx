import { Button } from '@/components/ui/button';
import { useResumeStore } from '@/store/useResumeStore';
import type { TemplateType, FontFamily } from '@/types/resume';
import { Palette, Type, Layout } from 'lucide-react';

const TEMPLATES: { id: TemplateType; label: string }[] = [
  { id: 'classic', label: 'Classic' },
  { id: 'modern', label: 'Modern' },
  { id: 'minimal', label: 'Minimal' },
];

const FONTS: { id: FontFamily; label: string }[] = [
  { id: 'sans-serif', label: 'Sans' },
  { id: 'serif', label: 'Serif' },
];

export function CustomizationToolbar() {
  const {
    template,
    accentColor,
    fontFamily,
    setTemplate,
    setAccentColor,
    setFontFamily,
  } = useResumeStore();

  return (
    <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-xl border border-border bg-background/95 px-4 py-2 shadow-lg backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="flex items-center gap-2 border-r border-border pr-3">
        <Layout className="size-4 text-muted-foreground" />
        <span className="text-xs font-medium text-muted-foreground">Template</span>
        {TEMPLATES.map((t) => (
          <Button
            key={t.id}
            variant={template === t.id ? 'default' : 'ghost'}
            size="xs"
            onClick={() => setTemplate(t.id)}
          >
            {t.label}
          </Button>
        ))}
      </div>
      <div className="flex items-center gap-2 border-r border-border pr-3">
        <Palette className="size-4 text-muted-foreground" />
        <input
          type="color"
          value={accentColor}
          onChange={(e) => setAccentColor(e.target.value)}
          className="h-7 w-10 cursor-pointer rounded border border-input bg-transparent"
        />
      </div>
      <div className="flex items-center gap-2">
        <Type className="size-4 text-muted-foreground" />
        {FONTS.map((f) => (
          <Button
            key={f.id}
            variant={fontFamily === f.id ? 'default' : 'ghost'}
            size="xs"
            onClick={() => setFontFamily(f.id)}
          >
            {f.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
