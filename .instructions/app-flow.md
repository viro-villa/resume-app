# Application Flow: OpenResume

## 1. Entry Point
- User lands on a clean, minimal dashboard.
- Options: [Start New Resume] or [Import JSON Data].

## 2. The Workspace (Split Screen)
- **Left Panel (Editor):** - Accordion-style sections: Personal Info, Summary, Experience, Education, Skills, Projects.
    - Dynamic fields: "Add Experience" button generates new form blocks.
- **Right Panel (Preview):** - Real-time `PDFViewer` rendering the selected template.
    - Zoom controls (In/Out/Fit).

## 3. Customization Layer
- Floating Toolbar to:
    - Change Templates (Classic, Modern, Minimal).
    - Change Accent Color (Hex picker).
    - Change Typography (Serif vs. Sans-Serif).

## 4. Export & Save
- **Download PDF:** Generates the file immediately in-browser.
- **Save Config:** Downloads a `.json` file containing the user's data for future edits.