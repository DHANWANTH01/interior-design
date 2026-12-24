# Maison Aurelia — Luxury Interior Design Studio

A complete, frontend-only luxury interior design & home decor website built
with **React + Vite + CSS**. No backend, no database, no extra dependencies.

## Brand

**Maison Aurelia** — Interior Architecture & Design Studio. Warm ivory,
champagne beige, espresso brown, soft taupe and muted gold, with Cormorant
Garamond serif headings and Jost sans-serif body text.

## Features

- Sticky navbar with scroll state, gold hover underlines, active-section
  highlighting and a full-screen mobile menu
- Full-screen hero with parallax, entrance animations and a scroll indicator
- About section with editorial two-column layout, overlapping photos and
  animated count-up stats (120+ projects, 10+ years, 85+ clients)
- 8 services in an editorial layout (feature tile + varied card sizes);
  “Explore Service” scrolls to the contact form and pre-selects that service
- 9 featured projects in an asymmetrical grid with working category filters
  and a project detail modal
- Pinterest-style masonry design gallery (12 images)
- 6-step design process timeline
- 3 client testimonials with portrait photos
- 3 journal articles — “Read More” opens a full article modal
- Contact form with full frontend validation (name, email, phone, service,
  budget, description) and a beautiful success summary — demo submission only
- Footer with navigation, services, contact info and social links

All photography is real Unsplash imagery with lazy loading and on-error
fallbacks. Fully responsive (desktop / laptop / tablet / mobile) with no
horizontal overflow.

## Run locally

```bash
npm install
npm run dev        # development server (http://localhost:5173)
npm run build      # production build -> dist/
npm run preview    # serve the production build locally
```

## Deploy

The production build is static — deploy the `dist/` folder to any static
host (Netlify, Vercel, GitHub Pages, etc.). No server or database is needed.

## Versioning / rollback

The project is versioned with git. The first release is tagged `v1.0.0`:

```bash
git log --oneline --decorate     # see versions
git checkout v1.0.0              # roll back to v1.0.0
git checkout main                # return to latest
```
