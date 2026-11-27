# دوا البرنس

A private, Arabic-first medication schedule and history app. Medication data, photos, and preferences stay in this browser's LocalStorage. There is no account, analytics, database, or medication advice.

## Run locally

- Install Node.js 20.9 or newer.
- Run `npm install` then `npm run dev`.
- Open http://localhost:3000.
- For an installable PWA and service workers, use HTTPS (localhost is also supported).

## Deploy to Vercel

Import this folder as a Next.js project in Vercel, keep the default build command `npm run build`, then deploy. The app is static-client behavior on Next.js hosting; no environment variables or database are needed.

## Data and safety

The current browser stores an explicit versioned JSON dataset in LocalStorage. Export a JSON backup in Settings before changing phones or clearing browser data. Imported files are shape-checked and replacement requires confirmation. Local browser storage can be cleared by the browser or device; keep a backup. Exported ICS entries can be imported into the phone's calendar. A service worker caches the app shell for later offline visits after the first online load; browser storage must remain available. Notifications are not dependable while the app is closed, so rely on supported device-calendar alerts as appropriate. Confirm every medication name, strength, dose, and schedule against its prescription; the app never recommends or changes doses.

## Diffusion Studio

The installed Windows application was located at `%LOCALAPPDATA%\DiffusionStudio` (version 0.216.0). Its installation contains Electron runtime files and command launchers, but no local image-generation documentation or API. The project uses a lightweight original SVG crown/capsule mark instead of assuming unsupported Studio capabilities.
"# wagih-pills" 
