# Kenza Madeline Karly — Portfolio

Single-page interactive portfolio for Melbourne-based interior architecture (Honours) graduate, designer, and content creator **Kenza Madeline Karly**, built with Vite, vanilla HTML/CSS/JS, and GSAP (`Draggable`, `Flip`).

## Project Structure

```text
├── index.html                   # Entry document + OG/Twitter metadata + Montserrat font
├── package.json                 # Vite + GSAP dependencies
├── vite.config.js               # Static build configuration
├── public/
│   ├── assets/                  # Downloaded brand, portrait, CV, project, logo & post media
│   └── data/                    # Structured JSON content layer
│       ├── profile.json         # Identity, bio, contact links, CV path
│       ├── resume.json          # Education, awards, experience, leadership, skills & archive drawer
│       ├── works.json           # 16 projects & content pillars (01–16)
│       ├── videos.json          # Top 10 videos chart + 12 favourites carousel items
│       ├── stats.json           # @kenzozozoy counters, chart legend & content pillars
│       └── haven.json           # HAVEN axonometric & 9 room walkthrough coordinates
└── src/
    ├── main.js                  # App bootstrap & hash/filter routing
    ├── styles/
    │   ├── tokens.css           # Design tokens (palette, Montserrat, spacing, easing)
    │   ├── base.css             # Grid-paper background, intro, progress bar, custom cursor, nav
    │   ├── sections.css         # Hero block stage, 01 About lanyard ID card, resume & skills
    │   ├── desk-content.css     # 02 Works, interactive desk, gallery wall, @kenzozozoy & HAVEN
    │   └── overlays.css         # Full-screen project modal & archive drawer modal
    └── modules/
        ├── utils.js             # DOM helpers, JSON loader, image placeholder fallback
        ├── hero.js              # Living axonometric cover stage + cursor tilt/parallax
        ├── lanyard.js           # GSAP Draggable pendulum ID card + 3D flip + resume/skills
        ├── desk.js              # Interactive SVG desk + 5 hotspots + "found X/5" + drawer
        ├── gallery.js           # Category tabs + GSAP Flip grid + modal viewer (Esc/arrows/swipe)
        ├── contentPanel.js      # Count-up stats, Top 10 chart, pillar filter, 3D reels carousel
        ├── haven.js             # HAVEN exploded axonometric room walkthrough
        └── contact.js           # Doodle stickers, magnetic CTAs, footer index, cursor & observers
```

## Local Development

Requires **Node.js 18+** and **npm** (or pnpm).

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Production Build & Static Preview

```bash
npm run build
npm run preview
```

This emits a static bundle into `dist/`, ready to deploy on Netlify, Vercel, Cloudflare Pages, or GitHub Pages.
