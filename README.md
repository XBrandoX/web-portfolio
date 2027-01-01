# Web Portfolio — Brando (v1)

A lightweight, **mobile-first** static hybrid portfolio built with **Astro 5** and **TypeScript**, designed for fast event/Instagram viewing and free-tier hosting on **GitHub Pages**.

## Highlights

- **Minimalist Light Gallery Canvas** — Warm alabaster ground, subtle stone hairlines, and generous breathing room so photography stays central.
- **Character Build-Inspired Navigation** — Desktop vertical diamond node rail and compact mobile bottom dock (`01 Gallery`, `02 Profile / CV`, `03 3D Hub`, `04 Contact`, plus reserved slots `05 Video` and `06 Notes`).
- **Combinable Multi-Tag Archive** — Every photo entity supports multiple tags (no rigid folders), `ALL` / `ANY` filter modes, instant search, compact Instagram-style **Grid** vs **Editorial** layout toggle, URL-persisted filters, and a swipe/keyboard **Lightbox** with deep links (`?photo=<slug>`).
- **6-Language i18n Built In** — Static routes and full UI dictionaries for English (`en`), Spanish (`es`), Basque (`eu`), Japanese (`ja`), Chinese (`zh`), and Korean (`ko`), with automatic fallback to `en` and per-locale CJK font loading.
- **Lazy 3D Hub** — Loads a lightweight 2D poster fallback by default (respecting `Save-Data` and `prefers-reduced-motion`). Clicking **Load 3D Preview** dynamically imports Three.js on demand (0 bytes added to initial page load) and supports plugging in a real `.glb` anime model via `PUBLIC_MODEL_3D_URL`.
- **Decoupled Media & Consent Hygiene** — Zero heavy raw binaries committed to Git. `src/data/photos.ts` uses tiny SVG demo artworks in `public/demo/` for instant v1 testing and resolves to an external CDN when `PUBLIC_MEDIA_BASE_URL` is configured. Internal fields (`consentVerified`, `consentLogRef`) are stripped before client serialization.

---

## Quick Start (Local)

### With Node.js (Recommended)
```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs static site to dist/
npm run preview   # preview dist/ locally
```

### With Deno 2 (no Node installation required)
```bash
deno install --allow-scripts
deno task dev     # or: deno run -A npm:astro dev
deno run -A npm:astro build
```

---

## Deploy to GitHub Pages (Free Tier)

1. Push this repository to GitHub (`main` branch).
2. In your repository go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) automatically builds and deploys `dist/` on every push to `main`.
4. Your site will be live at `https://xbrandox.github.io/web-portfolio/`.
   - If you later add a custom domain, set repository variable `PUBLIC_BASE_PATH` to `/` and `PUBLIC_SITE_URL` to `https://yourdomain.com`.

---

## Connecting External Media Storage (Decoupled from Git)

To keep the Git repository lightweight:
1. Upload optimized derivatives (`thumb`, `grid`, `full` as WebP/AVIF — never raw camera files) to a free-tier CDN such as Cloudflare R2, Cloudinary, or ImageKit.
2. Set `PUBLIC_MEDIA_BASE_URL` (in `.env` locally or GitHub Repository **Settings → Secrets and variables → Actions → Variables**).
3. Update `variants` paths in [`src/data/photos.ts`](src/data/photos.ts) to match your object keys (e.g. `photos/kyoto-dusk-grid.webp`).

## Connecting a Custom 3D Anime Model

1. Host your optimized `.glb` (preferably Draco/KTX2 compressed) externally.
2. Set `PUBLIC_MODEL_3D_URL` to its HTTPS URL.
3. The 3D Hub ([`src/components/Hub3D.astro`](src/components/Hub3D.astro)) will lazily fetch and frame your `.glb` model only when visitors click **Load 3D Preview**.

---

## Consent & Takedown Log

- Do **not** commit personal contact details of subjects to this public repo.
- Copy [`src/data/consent-log.example.json`](src/data/consent-log.example.json) to `src/data/consent-log.json` (already gitignored) to track event approvals and takedown requests privately.
- Set `consentVerified: true` and `consentLogRef` on photo entries in `src/data/photos.ts`; `toPublicPhoto()` in [`src/lib/media.ts`](src/lib/media.ts) strips both fields before emitting client HTML/JSON.
- Set `watermark: true` on series where subtle preview watermarks are desired (e.g. portraits and cosplay).

---

## Project Customization Checklist

- Update author name, handle, email, and social links in [`src/config/site.ts`](src/config/site.ts).
- Replace sample CV entries in [`src/data/cv.ts`](src/data/cv.ts).
- Replace camera gear and bio in [`src/data/hub.ts`](src/data/hub.ts).
- Replace sample photo entries in [`src/data/photos.ts`](src/data/photos.ts) and add real CDN URLs.
- Enable future modules (`video`, `notes`) by changing `status: 'planned'` to `'active'` in [`src/data/modules.ts`](src/data/modules.ts).
