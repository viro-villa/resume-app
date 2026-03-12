# Project Roadmap & Tasks

## Phase 1: Project Setup 🏗️
- [ ] Initialize Vite + React + TS project.
- [ ] Install dependencies: `npm i lucide-react zustand @react-pdf/renderer clsx tailwind-merge`.
- [ ] Setup `shadcn/ui` (Run: `npx shadcn-ui@latest init`).
- [ ] Define `types/resume.ts` interface.

## Phase 2: Core State 🧠
- [ ] Create `store/useResumeStore.ts` with Zustand.
- [ ] Implement `addExperience`, `updateExperience`, and `removeExperience` actions.
- [ ] Add LocalStorage persistence middleware.

## Phase 3: The Editor UI ✍️
- [ ] Build `Header.tsx` (Logo, Import/Export, Download buttons).
- [ ] Build `EditorPanel.tsx` with shadcn Tabs.
- [ ] Implement dynamic form fields for Experience and Education.

## Phase 4: PDF & Templates 📄
- [ ] Build `templates/ClassicTemplate.tsx` using @react-pdf components.
- [ ] Create `PreviewPanel.tsx` using `PDFViewer`.
- [ ] Implement template switching logic.

## Phase 5: Polishing & Deployment 🚀
- [ ] Add "Print-Friendly" CSS media queries.
- [ ] Implement JSON Import/Export logic.
- [ ] Deploy to Vercel via GitHub integration.