# Add an "Install as app" (PWA) system to Study Sphere

## Context

Study Sphere is an existing, working static web app: React 18, TypeScript (strict), Vite 6, react-router-dom 6 with HashRouter, lucide-react, plain CSS in one file, vitest. It is hosted on GitHub Pages under the base path `/Study-Sphere/` (set in `vite.config.ts`). Personal data lives only in localStorage.

Another app of mine, "Cover Page Builder", already has an install system that I like. Replicate **the same behaviour and the same user experience** in Study Sphere, adapted to this project's stack, design and routing. Do not copy that app's own design, wording about covers/labs, version dropdown, or its online/offline download options. Only the install behaviour is wanted.

## Hard rules

1. Do not change any existing feature, page, route, colour, font or layout. This is an additive change.
2. No new runtime dependencies and no PWA plugin (no vite-plugin-pwa, no Workbox). Use the browser's native Web App Manifest and Service Worker.
3. Everything must work under the GitHub Pages base path `/Study-Sphere/` and keep `HashRouter`. Never hard-code absolute paths like `/sw.js`; paths must respect the Vite base.
4. Keep it static: no backend, no accounts, no analytics, no push notifications, no background sync.
5. Do not write placeholder behaviour. Every case listed below must really work, and you must test it.
6. Work in the numbered steps below. After each step, state what you did, then continue. If something cannot be done, say so clearly instead of faking it.

## Step 1: Web App Manifest

Create a manifest for the app with these properties:
- Name "Study Sphere", short name "Study Sphere", and a one-sentence description of a personal visual library for statistics and mathematics.
- Display mode standalone.
- Start URL and scope relative to the app's base so it works at `/Study-Sphere/`. Also set a stable app id.
- Theme colour: the deep ink navy already used by the brand mark (#14213d). Background colour: the paper colour already used by the site (#f4f6f8).
- Icons: 192x192 and 512x512 (purpose "any") and a 512x512 maskable icon whose artwork sits safely inside the central safe zone.

Link the manifest from `index.html` using the Vite base URL, and make the `theme-color` meta tag consistent with the manifest.

## Step 2: Icons

Generate real PNG icons (do not leave placeholders) from the existing brand mark: a rounded dark navy square (#14213d) with the yellow (#ffd23f) bell-curve stroke used in `public/favicon.svg`. Produce:
- icon 192, icon 512, a maskable 512 with extra padding, and an Apple touch icon 180x180.
- Put them in `public/` and reference the Apple touch icon from `index.html`.
- Keep the existing SVG favicon too.

## Step 3: Service worker (same strategy as Cover Page Builder)

Create a service worker file in `public/` and register it. Required behaviour:
- Precache a small app shell on install (the start page, the manifest and the icons), then activate immediately and take control of open pages.
- On activation, delete every older cache that does not match the current cache name. Use a versioned cache name so a new release replaces the old cache.
- Only handle GET requests from the same origin. Ignore everything else (including Google Fonts and Google Drive links).
- Strategy is network-first with cache fallback: try the network, store a copy of successful same-origin responses in the cache, and if the network fails serve the cached copy. For page navigations that fail while offline, fall back to the cached start page so the app still opens. For anything not cached, return a plain 503 offline response.
- Registration happens only in production builds, only over http or https, after the window load event, using the Vite base URL for both the script path and the scope. Registration errors must be swallowed silently. The service worker must NOT register in the dev server, so development is never affected by stale caches.

## Step 4: Capture the install event early

The browser fires its install-available event only once and early. Capture it before React mounts (for example in a small script in `index.html` or at the very top of `main.tsx`), prevent the default mini-infobar, and keep the event in a global that the React app can read later. Also listen for the "app installed" event: clear the stored event, mark the app as installed, and notify React with a custom event.

## Step 5: Install experience in the UI

Add a small, self-contained install feature (one hook or module for the logic and one component for the toast) with this exact behaviour:

**Entry points**
- An "Install app" button in the top bar next to the search box on desktop, and an "Install app" item at the bottom of the mobile menu. Use the existing button styles and a lucide icon. It must be keyboard accessible and match the current design. Do not use all-caps labels, emoji or gradients.
- Hide the button when the app is already running as an installed app.
- Also support a URL flag: if the address contains the `install` query parameter, show the install bar once on load, then remove that parameter from the address without reloading. (Note that Study Sphere uses HashRouter, so the query parameter comes before the hash.)
- Do NOT pop the install bar up automatically on every visit. It appears only when the user clicks the button or uses the URL flag.

**Install bar (toast)**
- A bottom toast with a short message and two controls: "Install" and a close button. Message text: "Install Study Sphere as an app?"
- Message-only toasts (no buttons) disappear by themselves after 4.5 seconds. The install-question toast stays until the user acts.
- It must use polite live-region semantics, be reachable by keyboard, never cover the footer links permanently, avoid the phone safe area, and respect reduced-motion settings.

**Click handling, cover every case**
1. Already installed or running standalone: hide any toast and show "Already installed".
2. Install event available: show the browser's native install dialog. If the user accepts, show "Study Sphere installed as an app." If the user dismisses, just hide the toast. If the dialog throws an error, show the fallback message below.
3. No install event available (iPhone/iPad Safari, Firefox, desktop Safari, or criteria not met): show a fallback message. On iPhone and iPad (including iPadOS that reports itself as a Mac with touch) say: "Tap Share, then Add to Home Screen." On everything else say: "Open your browser menu and choose Install app or Add to Home screen."
4. The "app installed" event arriving at any time shows the install confirmation once (do not repeat it).

"Running as an installed app" is detected with any of: the standalone display-mode media query, the fullscreen display-mode media query, the iOS standalone navigator flag, or the installed flag set by the install event.

## Step 6: About page and README

- Add a short "Install and offline use" section to the About page in plain language: how to install, and that after the first visit the pages you have opened keep working offline. Be honest about limits: Google Fonts and Google Drive PDFs need internet, and notes and PDF links stay in this browser and do not sync to other devices.
- Update the README: a short section on the install system, the cache version name and how to bump it on release, how to test installability locally, and the GitHub Pages requirement (HTTPS is provided automatically).
- Add the new files to the README structure list.

## Step 7: Tests and verification

Keep all 9 existing tests passing. Add unit tests for the pure logic: iOS detection (including iPadOS as Mac with touch), standalone detection, and the choice of message for each of the cases above. Then run the type-check and production build with zero errors.

Then verify in a real production preview served under the `/Study-Sphere/` path (not the dev server), in Chrome:
- The manifest loads without errors and all icons resolve.
- The service worker is registered, activated and controlling the page, and the app is reported as installable.
- After one online visit, switch the network off and reload: the app still opens and navigation between pages still works.
- The install flag in the URL shows the bar and is removed from the address afterward.
- The install button disappears when launched as an installed app.
- No horizontal scrolling on a 375px-wide screen, and the existing 9 tests and the build still pass.

Report honestly which of these you could actually test yourself and which depend on a real browser's native install dialog (the dialog itself cannot be automated; say so and tell me exactly how to check it by hand on desktop Chrome, Android Chrome and iPhone Safari).

When finished, list every file you created or changed, then stop and wait for my next instruction.
