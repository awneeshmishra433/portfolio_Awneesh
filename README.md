# Awneesh Mishra — Portfolio

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Portfolio-0070f3?style=for-the-badge&logo=vercel&logoColor=white)](https://portfolioawneesh.vercel.app/)

Personal software engineering & AI/ML portfolio built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**.

**Live Demo:** [portfolioawneesh.vercel.app](https://portfolioawneesh.vercel.app/).

## Highlights
- **Fast startup & lightweight bundle** — zero Three.js / WebGL / heavy video bloat.
- **Subtle 2D & CSS 3D motion** — interactive 2D `<canvas>` neural constellation background, CSS 3D perspective tilt cards with cursor spotlight, scroll-triggered reveals, and typing role animation (all respecting `prefers-reduced-motion`).
- **Recruiter-ready sections** — Hero & Stats, Filterable Skills (6 categories), Featured Projects with multi-screenshot gallery modal, DSA & Interview Prep repos, Education Timeline, Certifications & Leadership, and Contact (copy email + pre-filled email draft).
- **Accessible & responsive** — semantic single `<h1>`, keyboard-accessible modals (`Esc`, arrow keys), WCAG-friendly contrast, and clean mobile/tablet/desktop layouts.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Production Build

```bash
npm run build
npm run start
```

## Updating Content
- All personal details, skills, projects, education, certifications, and links live in `data/portfolio.ts`.
- Replace `public/Awneesh_Mishra_Resume.pdf` whenever you update your resume.
- Add real storefront screenshots for **e-farmers** in `public/images/projects/` and update the `images` array for `efarmer` in `data/portfolio.ts` to replace the built-in UI preview.
