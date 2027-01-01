# Hybrid Portfolio

## 1. Project Summary
A personal, scalable, *mobile-first* web portfolio, initially conceived as a fast and convenient showcase for displaying photography at events (e.g., from a smartphone or via an Instagram link) and evolving into a personal brand.

- **Author Profile:** Computer engineer working as a consultant (technical CV integrated as a secondary/complementary section).
- **Primary Focus:** Artistic photography (landscapes, wildlife, *street photography*, *cosplay*, anime figures, *in-game* / *virtual photography*).
- **Base Aesthetic:** Minimalist, light, clean, and editorially spacious (gallery style / Instagram-like grid), with a distinctive touch in navigation inspired by *Character Build* screens from gacha games (*Genshin Impact*, *Wuthering Waves*, *Arknights: Endfield*).
- **Budget Constraint:** Top priority on free tier services for web hosting and image storaging, low maintenance, and low operational overhead.

## 2. Goals and Audience
- **Immediate Use:** Showcasing the portfolio in person at events and sharing from social media (primarily consumed on smartphones).
- **Future Use:** Personal branding, attracting specific photography collaborations/commissions, and supporting the technical/consulting profile.
- **Diverse Audience:** Casual visitors, *cosplayers*/clients looking for a specific style, *gaming*/VP communities, and recruiters/consulting clients.

## 3. Functional and Content Requirements
### 3.1 Multi-Tag Gallery (No Rigid Folder Hierarchy)
- Each work/photo is an entity with **multiple tags** (e.g., `["japan", "portrait", "cosplay"]`).
- Combinable filtering and views by tag (a single photo appears in all views/searches matching its tags).
- Built to grow in the future with new content types (e.g., videography, essays, technical notes) without breaking the data model.

### 3.2 Main Sections (Mapped to the *Character Build*-Style Menu)
Instead of *Skills / Weapon / Constellations*, adapt the navigation nodes to:
- **Photography / Gallery** (core of the site, tag filters, detail/lightbox view).
- **Resume / Technical Profile** (engineering and consulting background).
- **About Me / 3D Hub** (presentation of the anime 3D model and context).
- **Reserved Slots for Scalability** (e.g., Video / Projects / Contact).

### 3.3 3D / Gacha UI Experience on Mobile
- The *Character Build*-style menu should function as an **incremental base concept** (lightweight MVP first, polish later).
- **Mobile Performance Rule:** Do not block initial load with heavy 3D scenes. Use a static image/*poster* or 2D *fallback* by default on slow connections or modest devices, and load the anime 3D model lazily (*lazy loading*) or in a dedicated view.

### 3.4 Internationalization (i18n)
Target languages built into the routing/dictionary design:
- Spanish (`es`)
- Basque (`eu`)
- English (`en`)
- Japanese (`ja`)
- Chinese (`zh`)
- Korean (`ko`)

*Implementation Note:* Avoid hardcoded strings in components; use translation keys, *fallback* to `en`, and typefaces/fonts with support for CJK and Latin diacritics (including `ñ`).

### 3.5 Rights, Consent, and Media Protection
- **Consent:** Photos of people taken at events have prior confirmation from the subjects to be shared on social media. Maintain internal tracking (e.g., a non-public field in source metadata or a separate log) to handle takedown requests.
- **Realistic Technical Protection:**
  - Serve optimized derivatives (WebP/AVIF, responsive sizes) instead of raw/original files.
  - Evaluate subtle watermarks depending on the series (especially portraits/cosplay).
  - Preserve authorship in metadata where the pipeline allows, assuming that no web measure prevents 100% of screenshots or downloads.

## 4. Proposed Base Architecture
- **Frontend / Static Site:** Modern framework geared toward performance and SEO/sharing (e.g., Astro or exportable/SSG Next.js), with a *mobile-first* design.
- **App Hosting:** GitHub Pages (or an equivalent free alternative if extra headers/rules are required).
- **Media Storage and Delivery (Decoupled from Git):**
  - Git Repository: code, i18n configuration, JSON manifests of works and tags, CV.
  - External free service with CDN for images and derivatives (current quotas to be validated before finalizing the provider).
- **Data Model (Conceptual):**
  - `PhotoItem`: `id`, `slug`, `tags[]`, `categoryHint` (optional), `aspectRatio`, `variants` (thumb, grid, full), `captions` (per language), `meta` (date, optional camera/game, credits), `consentVerified` (internal/build use).
  - `CvSection` / `ModuleSlot`: extensible structure for future modules (e.g., `video`).

## 5. Guidelines for AI Agents and Collaborators
- **Do not upload heavy binaries to the repo.**
- **Respect the light/minimalist theme** as the default baseline; the gacha nod lives in the navigation structure, micro-interactions, and framing of the 3D model, not in overwhelming the photos.
- **Prioritize *time-to-first-photo*** for quick mobile viewing (Instagram/events).