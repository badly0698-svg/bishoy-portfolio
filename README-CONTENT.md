# Centralized Portfolio Content Guide

You can add or update all portfolio content without modifying any HTML, CSS, or animation JavaScript.

## 1. Asset Folders
Place real media inside the organized folders under `assets/`:
- `assets/personal/` — Transparent PNG portrait & CV PDF
- `assets/brands/` — Brand logos or cover visuals
- `assets/designs/` — Graphic design posters, social media visuals, thumbnails
- `assets/photography/` — Product, food, commercial, portrait & BTS photos (and optional before/after pairs)
- `assets/videos/` — MP4 Reels (9:16) and Commercial films (16:9) + poster images
- `assets/advertising/` — Ad creatives, ad videos, and verified performance screenshots
- `assets/ai/` — AI creative images, concept visuals, and videos
- `assets/case-studies/` — Integrated brand campaign visuals

## 2. Data Modules (`src/data/`)
- `personal-info.js` — Name, titles, portrait path, CV path
- `contact.js` — WhatsApp, Email, LinkedIn, Behance, Instagram, CV URLs
- `brands.js` — Brand registry (`id`, `title`, `category`, `coverImage`, etc.)
- `designs.js` — Brand-grouped graphic design projects (EP02)
- `photography.js` — Photography collections & optional `beforeSrc`/`afterSrc` (EP03)
- `videos.js` — 9:16 & 16:9 video showcase items (EP04)
- `advertising.js` — Advertising case studies & verified metrics (EP05)
- `ai-projects.js` — AI Playground workflow demos & prompts (EP06)
- `case-studies.js` — Integrated brand campaign journeys (EP07)

## 3. Publishing in Production Mode
For each real item you add:
1. Set `isPlaceholder: false` and `visible: true`.
2. Preview with `?mode=production` (all remaining placeholders auto-hide).
3. When ready to publish permanently, change `defaultMode: 'production'` inside `src/data/content-config.js`.
