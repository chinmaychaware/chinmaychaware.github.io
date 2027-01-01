# Assets & Design Tokens Audit

## 1. Asset Status

All **164** image, icon, and PDF assets referenced on `https://kenzakarly.com/` were downloaded and placed under `public/assets/`:

- **Core brand & profile:** `/assets/logo_k.png`, `/assets/apple-touch-icon.png`, `/assets/og-image.jpg`, `/assets/hi/portrait-hi.jpg`, `/assets/Kenza-Karly-CV.pdf`
- **Hero & block figures:** `/assets/fig/f-dance.png`, `f-couple.png`, `f-rope.png`, `f-jump.png` (inline SVG figures are embedded in `src/modules/hero.js`)
- **Project galleries & thumbnails (`/assets/hi/` and `/assets/work/`):** All 16 works (`HAVEN`, `CERA`, `REGENT`, `THE PAVILLION`, `HYDRASOL CANOPY`, `321 SCOPE`, `PORTABLE PARLIAMENT`, `GACPLAN`, `EAGLES JERSEY`, `INTERIOR PHOTOGRAPHY`, `EVENT PHOTOGRAPHY`, `GRADUATION PHOTOGRAPHY`, and the 4 content pillars) plus `/assets/hi/haven-axo.jpg`, `/assets/hi/gradx-award.jpg`, and `/assets/fr_model.jpg`
- **Social / Reels thumbnails (`/assets/posts/`):** All 24 Instagram/TikTok post covers used in the Top 10 chart, content pillars, and "some favourites" 3D carousel
- **Skill & software badges (`/assets/logos/`):** All 22 software/platform icons (`rhino.png`, `revit.svg`, `grasshopper.png`, `sketchup.png`, `d5.png`, `enscape.svg`, `vray.png`, `figma.svg`, `ps.svg`, `ai.svg`, `id.svg`, `lrc.svg`, `ae.svg`, `capcut.svg`, `canva.png`, `dji.svg`, `chatgpt.svg`, `claude.svg`, `wix.svg`, `slack.svg`, `excel.svg`, `word.svg`, `powerpoint.svg`)

### Items for Owner Review

1. **Separate lightweight thumbnails (`thumb` vs `hi`):** On the live reference site, most project cards reference `/assets/hi/*.jpg` directly for both `cover` and `gallery`. `public/data/works.json` keeps separate `thumb` and `hi` fields so smaller compressed thumbnails (e.g. under `/assets/work/`) can be swapped into `thumb` without touching any code.
2. **Hero block-field artwork:** In the live site, the hero is constructed programmatically from CSS blocks, blurred sky discs, Montserrat typography, `f-dance.png`, and inline vector scale figures (`COVFIG`), rather than a single raster texture.
3. **Interactive desk illustration:** In the live site, the desk scene is a procedural inline SVG with live clock, live month calendar, and animated hotspots rather than a static image file.
4. **Content-creation stats & video view counts:** Exact values (`1.2M`, `5.3M`, `23`, `8.8K`, and Top 10 counts) were verified from `https://kenzakarly.com/` markup and `data.js` and stored in `public/data/stats.json` and `public/data/videos.json` for easy periodic updates.
5. **Works count:** The live site's `WORKS` dataset contains **16** entries (`01`–`12` design/photo works + `13`–`16` content-creation pillars), whereas the static desk button label originally displayed `15`. This build binds the counter dynamically to `works.length` (`16`).

---

## 2. Design Tokens Note (Verified vs. Adjusted)

All primary visual tokens in `src/styles/tokens.css` were verified directly against `https://kenzakarly.com/` (`style.css` & `<head>`):

- **Typography:** `Montserrat` (`300`, `400`, `500`, `600`, `700`) via Google Fonts.
- **Core palette:** `--navy: #132339`, `--maroon: #4a1220`, `--sky: #d1e7f8`, `--steel: #8ea6c2`, `--label: #a9c4df`, `--ink: #1e1f24`, `--grey: #6f7480`, `--line: #edf0f4`, `--node: #dfe4eb`, `--paper: #ffffff`.
- **Category & index accents:** `--c1: #6f8a5e`, `--c2: #7a2e3a`, `--c3: #8c6a3f`, `--c4: #d8a93b`, `--c5: #9b3b50`, `--c6: #5d4a87`, `--c7: #8fb6e3`, `--c8: #4e5f7a`.
- **Inferred/added tokens:** `--sky-bar: #b7d2ec` (matches the third bar colour in the live Top 10 chart), `--ease: cubic-bezier(0.22, 1, 0.36, 1)` (smooth editorial easing), and `--ease-spring: cubic-bezier(0.3, 1.5, 0.5, 1)` (for pop-overs and card snaps).
