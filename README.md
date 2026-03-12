# OpenResume

A privacy-first, 100% free web application that lets you build, preview, and download professional resumes in PDF format—without paywalls, accounts, or watermarks. All data stays in your browser.

![OpenResume](https://img.shields.io/badge/OpenResume-Privacy%20First-blue) ![License](https://img.shields.io/badge/license-MIT-green)

## Features

- **Live Preview** — Side-by-side editing with instant updates as you type
- **3 Professional Templates** — Classic, Modern, and Minimal layouts
- **Auto-Save** — Progress persisted in LocalStorage so you never lose work
- **Import/Export** — Save resume data as JSON for future editing
- **Client-Side PDF** — High-fidelity, ATS-friendly PDF export—no server required
- **Customization** — Switch templates, accent colors, and typography on the fly

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React 19, Vite, TypeScript |
| UI | Tailwind CSS, shadcn/ui, Lucide icons |
| State | Zustand with LocalStorage persistence |
| PDF | @react-pdf/renderer |

## Quick Start

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/viro-villa/resume-app.git
cd resume-app

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

Output is in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
resume-app/
├── src/
│   ├── components/       # React components
│   │   ├── ui/          # shadcn UI primitives
│   │   ├── Header.tsx
│   │   ├── EditorPanel.tsx
│   │   ├── PreviewPanel.tsx
│   │   ├── CustomizationToolbar.tsx
│   │   ├── Dashboard.tsx
│   │   └── Workspace.tsx
│   ├── templates/       # PDF resume templates
│   │   ├── ClassicTemplate.tsx
│   │   ├── ModernTemplate.tsx
│   │   └── MinimalTemplate.tsx
│   ├── store/           # Zustand state
│   ├── types/           # TypeScript definitions
│   └── lib/             # Utilities
├── .instructions/       # Product specs & roadmap
└── vercel.json         # Vercel deployment config
```

## Usage

1. **Start New Resume** — Click "Start New Resume" on the dashboard to begin from scratch.
2. **Import JSON** — Load a previously saved resume config file.
3. **Edit** — Fill in Personal Info, Summary, Experience, Education, Skills, and Projects using the accordion sections.
4. **Customize** — Use the floating toolbar to change template, accent color, or typography.
5. **Export** — Download as PDF or save your data as JSON for later.

## Deployment

### Vercel (Recommended)

1. Push this repo to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Deploy—no extra configuration needed (see `vercel.json`)

### Other Platforms

The app is a static SPA. Build with `npm run build` and serve the `dist/` folder from any static host (Netlify, Cloudflare Pages, GitHub Pages, etc.).

## Privacy

- No accounts or sign-up required
- All data stored in your browser (LocalStorage)
- PDF generation runs entirely client-side
- No data is sent to any server

## License

MIT
