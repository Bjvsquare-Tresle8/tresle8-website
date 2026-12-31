# TRESLE8 Marketing Website (V5)

Static marketing website for **TRESLE8** (`https://tresle8.com` / `https://tresle8.web.app`), packaged for Google Firebase Hosting with zero build step and zero external runtime CDN dependencies.

## Architecture Overview

Only `public/` is published to Firebase Hosting (`firebase.json`).

- **6-Scene Editorial Deck (`public/index.html`, `public/styles/main.css`, `public/scripts/main.js`):**
  1. `#top` (**Overview**): Hero headline, `Opening day` film modal, and rotatable 3D WebGL 8-piece chrome emblem (`public/scripts/sculpture.js` with alpha WebM + WebP fallbacks).
  2. `#platform` (**Platform**): Local interactive `TRESLE8 Live` briefing examples (non-live, zero network calls) and quick-access dock.
  3. `#solutions` (**Solutions**): Connected workflow tabs (`Operations`, `People`, `Growth`) with `#path-dialog` linking each outcome to 3 modules.
  4. `#modules` (**Modules**): Interactive V4 laptop viewport (`public/scripts/workspace.js`, `public/styles/workspace.css`) displaying all 20 real TRESLE8 product screens (18 modules + Core Hub + Module Store), transparent coordinate-mapped hotspots, guided `Play tour`, `Browse modules` search & filter modal, `Fit whole screen`, `Expand workspace`, and zoom/pan lightbox (`#viewer`).
  5. `#isolation` (**Security**): Private workspaces & SA residency (`africa-south1`), zero-replication BYOS cloud storage (Google Drive / Microsoft SharePoint & OneDrive), Google Workspace & Microsoft 365 SSO + human approval, immutable SHA-256 audit trail, and the `Five to nine` audit film.
  6. `#founders` (**Founders**): Founders programme offer, commercial plans & ZAR billing modal (`#plans-dialog`: PayFast SA / B2B EFT), booking & workspace links, and SA ECTA/POPIA legal links (`https://app.tresle8.com/#/legal/*`).
- **Self-Hosted Assets (`public/assets/`):** Local `Space Grotesk` and `Plus Jakarta Sans` `.woff2` fonts, brand assets (including `1200x630` `og-card.png`), 20 dashboard metallic icons (`assets/metallic/`), 20 product screenshots (`assets/screenshots/`), dual-codec captioned films (`assets/films/`), and motion plates (`assets/motion/`).
- **Strict Security & Caching (`firebase.json`):** Self-only CSP (`default-src 'self'`; no external font/script CDNs), HSTS, `X-Frame-Options: DENY`, `no-cache` on `/` and `/index.html`, 1-year immutable caching on `.woff2`, 7-day caching on `.mp4`/`.webm`/`.vtt`, 24-hour caching on images, and 1-hour caching on `.css`/`.js`.
- **Deterministic Line Endings (`.gitattributes`):** Enforces LF on all text assets and binary handling on media so SHA-256 hashes in `verified-files.json` match identically across Windows, macOS, and Linux CI.

## Local Development & Verification

Requires **Node.js 18+** (CI runs on Node.js 22). No `npm install` or build step is needed.

```sh
# Start local preview server with HTTP Range streaming (http://127.0.0.1:5177/)
npm run dev

# Run full static, link, module, hotspot, media, emblem, and SHA-256 integrity suite
npm run verify
```

`npm run verify` executes `node verify.mjs` and checks all published files in `public/` against `verified-files.json`, verifies HTML IDs/links, validates all 20 product screens and metallic icons, tests `mapScreen` hotspot bounds and tour navigation, checks films/WebVTT captions, validates the 3D WebGL emblem geometry, and enforces zero leaked email addresses or banned demo heuristics.

## CI & Manual-Only Deployment Governance

- **Continuous Integration (`.github/workflows/verify.yml`):** Automatically validates JSON config and runs `npm run verify` on Pull Requests and branch pushes. **CI never auto-deploys.**
- **Firebase Target (`.firebaserc`):** Firebase Hosting project `tresle8` (`https://tresle8.web.app` / `https://tresle8.com`).
- **Deploy Preview Channel (manual, after `npm run verify` passes):**

```sh
firebase hosting:channel:deploy workspace-v5 --project tresle8
```

- **Deploy Production Hosting (manual ONLY from verified `main` after explicit human sign-off):**

```sh
npm run verify
firebase deploy --only hosting --project tresle8
```

Keep the previous Firebase Hosting release available in the Firebase Console for instant rollback.
