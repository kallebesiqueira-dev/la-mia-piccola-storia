# La mia piccola storia - Kallebe Gallo

<p align="center">
  <a href="https://la-mia-piccola-storia.vercel.app"><img src="https://img.shields.io/badge/%E2%96%B6%20Live%20demo-7C3AED?style=for-the-badge" alt="Live demo"></a>
  <img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white" alt="GSAP">
  <img src="https://img.shields.io/badge/license-MIT-A855F7?style=for-the-badge" alt="license">
</p>


Premium biographical website built with React 19, TypeScript, Vite 8 and TailwindCSS 4, featuring elegant micro-animations via Framer Motion and GSAP. Dedicated to the soccer career and spiritual journey of Kallebe Gallo.

## Preview

### Hero
![Hero](docs/screenshots/01-hero.png)

### Stats / Highlights
![Stats](docs/screenshots/02-stats.png)

### Biography
![Biography](docs/screenshots/03-biografia.png)

### Career Timeline
![Timeline](docs/screenshots/04-timeline.png)

### Clubs
![Clubs](docs/screenshots/05-clubes.png)

### Faith & Purpose
![Faith](docs/screenshots/06-faith.png)

### AC Ravecchia Tribute
![Tribute](docs/screenshots/07-tribute.png)

### Mobile
<img src="docs/screenshots/08-mobile-hero.png" alt="Mobile" width="320" />

## Quick start

```bash
npm install
npm run dev
```

## Stack

- React 19
- TypeScript
- Vite 8
- TailwindCSS 4
- React Router DOM
- Framer Motion + GSAP
- React Helmet Async
- i18next (PT / IT / EN)
- Zustand

## Highlights

- Premium, luxurious dark aesthetic representing Kallebe Gallo's football journey
- Multilingual support: Português (default), Italiano, Inglês
- SEO set up with canonical tags, OpenGraph, sitemap and robots.txt
- Smooth scroll-driven animations and a full-screen lightbox gallery

## Scripts

```bash
npm run build       # production build
npm run preview     # preview production build
npm run typecheck   # TypeScript project references check
npm run lint        # ESLint
```

## Regenerate screenshots

```bash
npm run preview -- --port 4173 &
node scripts/screenshots.mjs
```

---

Webdesigner: [Kallebe Gallo - etzahweb.com](https://www.etzahweb.com)

## 🌐 Live site

<p align="center"><img src="docs/live-preview.jpg" alt="Current capture of https://la-mia-piccola-storia.vercel.app" width="900"></p>

<p align="center"><sub>Current capture of https://la-mia-piccola-storia.vercel.app (12/2026)</sub></p>

## 🧩 Architecture & UML

> Diagrams written in [Mermaid](https://mermaid.js.org), derived from the code (schema and dependencies) and rendered natively by GitHub.

### Architecture

```mermaid
flowchart LR
    V([Visitor]) --> APP[React 19 + Vite]
    APP --> I18N[i18next<br/>language detector]
    APP --> SEC[Scroll chapters]
    SEC --> GS[GSAP ScrollTrigger]
    SEC --> FM[Framer Motion]
    APP --> TW[Tailwind CSS 4]
    APP -->|deploy| V[Vercel]
```


---

<div align="center">

**Built by [Kallebe Gallo](https://github.com/kallebesiqueira-dev)** · Full-Stack AI Engineer · co-founder of [CTRL Agency](https://ctrlagency.dev)

If you find this project useful, please ⭐ **star the repo** and [**follow me on GitHub**](https://github.com/kallebesiqueira-dev) for more.

[Portfolio](https://kallebegallo.ctrlagency.dev) · [LinkedIn](https://www.linkedin.com/in/kallebe-gallo-a55b01211) · [Email](mailto:kallebesiqueira@gmail.com)

</div>
