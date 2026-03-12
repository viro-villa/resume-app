# Project Roadmap & Tasks

## Phase 1: Project Setup 🏗️
- [x] Initialize Vite + React + TS project.
- [x] Install dependencies: `npm i lucide-react zustand @react-pdf/renderer clsx tailwind-merge`.
- [x] Setup `shadcn/ui` (Run: `npx shadcn-ui@latest init`).
- [x] Define `types/resume.ts` interface.

## Phase 2: Core State 🧠
- [x] Create `store/useResumeStore.ts` with Zustand.
- [x] Implement `addExperience`, `updateExperience`, and `removeExperience` actions.
- [x] Add LocalStorage persistence middleware.

## Phase 3: The Editor UI ✍️
- [x] Build `Header.tsx` (Logo, Import/Export, Download buttons).
- [x] Build `EditorPanel.tsx` with shadcn Accordion.
- [x] Implement dynamic form fields for Experience and Education.

## Phase 4: PDF & Templates 📄
- [x] Build `templates/ClassicTemplate.tsx` using @react-pdf components.
- [x] Create `PreviewPanel.tsx` using `PDFViewer`.
- [x] Implement template switching logic.

## Phase 5: Polishing & Deployment 🚀
- [x] Implement JSON Import/Export logic.
- [x] Add vercel.json for deployment.
- [ ] Deploy to Vercel via GitHub integration.