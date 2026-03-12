# Tech Stack: OpenResume

## Frontend Framework
- **React 19 (via Vite):** For high-performance rendering and modern hook support.
- **TypeScript:** To enforce a strict Resume Schema and reduce runtime bugs.

## UI & Styling
- **Tailwind CSS:** For utility-first styling and responsive design.
- **shadcn/ui:** For professional, accessible components (Inputs, Tabs, Dialogs).
- **Lucide React:** For clean, consistent iconography.

## State Management
- **Zustand:** Lightweight state management to sync the editor with the PDF preview.
- **Zustand Persist:** Middleware to sync state with `localStorage`.

## PDF Generation
- **@react-pdf/renderer:** Renders React components directly into a downloadable PDF.

## Deployment & Hosting
- **Vercel:** For automated CI/CD and global edge hosting.