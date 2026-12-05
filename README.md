# Visual Learning Hub 

A static-first academic learning website starter built with React, TypeScript and Vite.

## Features in this starter

- Responsive navigation bar
- Academic Library: semester → course → topic
- Sample Statistics courses and topics
- Learning Roadmaps
- Personal notes saved in the current browser using localStorage
- PDF Library: add Google Drive share links and open them
- No backend, account system or database server

## Run locally

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Deploy

This project uses `HashRouter`, so client-side pages work on static hosting without server rewrite rules.

For Cloudflare Pages:
- Connect this repository.
- Build command: `npm run build`
- Build output directory: `dist`

For GitHub Pages or GitLab Pages, use the generated `dist/` directory with the platform's static deployment workflow. Configure the Vite `base` value in `vite.config.ts` if deploying under a repository subpath.

## Add or edit academic content

Edit `src/data.ts`:
- `courses` contains semesters, courses and topic summaries.
- `roadmaps` contains learning paths.
- `pdfs` can contain predefined PDF entries.

The topic detail page currently contains a placeholder area. Add the actual explanations, equations, graphs and interactive visualizations as you prepare each topic.

## Google Drive PDFs

1. Upload a PDF to Google Drive.
2. Set sharing to `Anyone with the link` → `Viewer` if you want the file accessible to everyone who can access the website.
3. Copy the share URL and add it in the PDF Library.

The current starter opens the Google Drive link in a new tab. An embedded preview / custom PDF.js viewer can be added later.

## Notes and privacy

Notes are saved in localStorage in the browser. They do not sync between devices and may be lost if browser site data is cleared. This starter has no authentication or cloud backup.

## Important

This is a starter implementation, not a completed academic content library. The sample course list is illustrative; verify it against your official syllabus before publishing.
