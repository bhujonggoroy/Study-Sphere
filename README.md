# Study Sphere

A personal visual academic library for statistics and mathematics, built as a static site with React 18, TypeScript, Vite 6, React Router (`HashRouter`), and plain CSS.

## Features

- Interactive standard normal distribution demo on the home page
- Academic Library organized by level, semester, course, and topic
- Header search across courses and topics with keyboard navigation
- Learning Roadmaps
- Personal notes saved in `localStorage`
- PDF Library for organizing Google Drive links in `localStorage`
- Installable web app (PWA) with offline app-shell caching

## Run locally

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Note that the service worker is intentionally disabled in `npm run dev` so development is never affected by stale caches.

## Build, test, and preview

```bash
npm test
npm run build
npm run preview
```

Production output is generated in `dist/` with Vite `base: '/Study-Sphere/'`.

## Install as app (PWA) & offline caching

Study Sphere uses a native Web App Manifest (`public/manifest.webmanifest`) and a custom service worker (`public/sw.js`) with no third-party PWA plugins:

- **Early prompt capture**: `index.html` captures `beforeinstallprompt` and `appinstalled` before React mounts so install availability is never missed.
- **Entry points & URL flag**: Use the **Install app** button in the header (or mobile menu), or append `?install` before the `#` hash (for example `/Study-Sphere/?install#/library`) to open the install bar once on load.
- **Caching strategy**: `public/sw.js` precaches the app shell (`./`, `index.html`, manifest, and icons) on install and uses a **network-first with cache fallback** strategy for same-origin `GET` requests (ignoring Google Fonts and Google Drive). Offline page navigations fall back to the cached start page.
- **Bumping the cache version**: Update `const CACHE = 'study-sphere-v1'` in `public/sw.js` (e.g. to `'study-sphere-v2'`) on new releases so old caches are deleted on activation.
- **Testing installability locally**: Run `npm run build && npm run preview` and open `http://localhost:4173/Study-Sphere/` in Chrome (`localhost` is treated as a secure context, and production mode enables service worker registration).
- **Deployment requirement**: Service workers and browser installability require HTTPS. GitHub Pages provides HTTPS automatically for `.github.io` and custom domains.

## Project structure

```text
public/
  apple-touch-icon.png
  favicon.svg
  icon-192.png
  icon-512.png
  icon-maskable-512.png
  manifest.webmanifest
  sw.js
src/
  __tests__/
    data.test.ts
  components/
    Bits.tsx
    InstallToast.tsx
    Layout.tsx
    NormalDemo.tsx
    SearchBox.tsx
  data/
    academic.ts
    index.ts
    pdfs.ts
    roadmaps.ts
    types.ts
  lib/
    install.ts
    normal.ts
    storage.ts
  pages/
    About.tsx
    CoursePage.tsx
    Home.tsx
    Library.tsx
    NotFound.tsx
    Notes.tsx
    Pdfs.tsx
    Roadmaps.tsx
    TopicPage.tsx
  App.tsx
  main.tsx
  styles.css
  vite-env.d.ts
```

## Notes and privacy

Personal notes and PDF links are stored only in this browser's `localStorage`. They do not sync between devices and are removed if site data is cleared.
