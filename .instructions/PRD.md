# Product Requirements Document: OpenResume

## 1. Overview
A privacy-first, 100% free web application that allows users to build, preview, and download professional resumes in PDF format without paywalls, accounts, or watermarks.

## 2. Objectives
- Provide a high-quality PDF export that is **ATS-friendly**.
- Eliminate the "pay-to-download" frustration of current market solutions.
- Ensure user privacy by keeping all data in the browser (LocalStorage).

## 3. Key Features
- **Live Preview:** Side-by-side editing where changes appear instantly.
- **Template Library:** At least 3 professional layouts (Classic, Modern, Creative).
- **Data Persistence:** Auto-save progress so users don't lose work on refresh.
- **Import/Export:** Support for JSON file uploads to "save" profiles for future editing.
- **Client-Side PDF:** High-fidelity PDF generation using `@react-pdf/renderer`.

## 4. Success Metrics
- Zero server-side database dependency (Cost efficiency).
- PDF passes standard ATS (Applicant Tracking System) readability tests.
- Under 2-second initial load time on Vercel. 