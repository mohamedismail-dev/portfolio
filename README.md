# Mohamed Ismail — Portfolio

Personal portfolio of **Mohamed Ismail**, Flutter Developer, UI/UX Designer and Technical Instructor based in Benha, Egypt.

**Live:** https://mohamed-ismail-dev.vercel.app

![Portfolio — desktop, dark theme](screenshots/desktop-hero-dark.jpg)

## Features

- **Bilingual EN/AR** — full Arabic translation with proper RTL layout, mirrored navigation and localized dates; language preference is remembered
- **Dark & light themes** — animated circular theme wipe on desktop, instant smooth blend on mobile; theme preference is remembered and applied before first paint (no flash)
- **Animated hero** — orbiting skill tiles, photo reveal and staggered text intro
- **Projects showcase** — detailed case-study panels for Lahza, Beytify, BloodDO, MetroStation, Rawh, Pinnday and MI Learn, with links to live apps and stores
- **Scroll-triggered reveals** — every section animates as it enters the viewport, tuned for zero scroll lag on phones
- **Fully responsive** — dedicated mobile layout with a glass hamburger menu, compact nav and touch-friendly controls
- **Accessible** — semantic HTML, focus states, reduced-motion support and theme-aware contrast

## Screenshots

| Desktop — light | Desktop — Arabic (RTL) |
| --- | --- |
| ![Desktop, light theme](screenshots/desktop-hero-light.jpg) | ![Desktop, Arabic RTL](screenshots/desktop-hero-ar-dark.jpg) |

| Projects | Phone — EN | Phone — AR |
| --- | --- | --- |
| ![Projects section](screenshots/desktop-projects-dark.jpg) | ![Phone, English](screenshots/phone-hero-dark.jpg) | ![Phone, Arabic](screenshots/phone-hero-ar-dark.jpg) |

## Tech Stack

- **HTML5 + CSS3 + vanilla JavaScript** — single-page site, no framework, no build step
- **CSS custom properties** for theming, View Transitions API for the theme wipe
- **Vercel** for hosting and deployment

## Typography

- **Space Grotesk** — English UI and headings
- **Instrument Serif** — English accent italic
- **Blaka** — the signature name mark
- **Thmanyah Sans** — Arabic (with the `ss01` stylistic set), Cairo as fallback

## Run Locally

It's a static site — serve the folder with any static server:

```bash
# Python
python3 -m http.server 8080

# or Node
npx serve .
```

Then open http://localhost:8080.

## Deploy

Deployed on [Vercel](https://vercel.com). `vercel.json` enables clean URLs; pushing to the connected branch (or `vercel deploy --prod`) ships a new production build.

---

© 2026 Mohamed Ismail
