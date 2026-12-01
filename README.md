<div align="center">

<img src="icon-192.png" width="120" alt="Mohamed Ismail Logo"/>

<h1 align="center">✨ Mohamed Ismail | Portfolio</h1>

<h3 align="center">Designing and building digital experiences. In two languages.</h3>

My personal corner of the web: a fast, bilingual portfolio with **full English and Arabic support**, **Light & Dark themes**, smooth animations and a warm, modern design.

<img src="screenshots/desktop-hero-dark.jpg" width="100%" alt="Portfolio Hero"/>

<br>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Figma](https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white)
![Languages](https://img.shields.io/badge/2-Languages-success?style=for-the-badge)
![Theme](https://img.shields.io/badge/Light%20%26%20Dark-Theme-black?style=for-the-badge)
![Responsive](https://img.shields.io/badge/Responsive-UI-blue?style=for-the-badge)

</div>

---

# 📖 Overview

This is the source code of my personal portfolio, live at [mohamed-ismail-dev.vercel.app](https://mohamed-ismail-dev.vercel.app).

It's a single-page site where I present my work, my experience and the products I've built or designed. It started as a simple page and grew into a little playground for details I care about: proper bilingual support, motion that stays out of the way, and a design that feels warm instead of corporate.

No framework, no build step. Just hand-written HTML, CSS and JavaScript.

---

# ✨ Features

- 🌍 **Fully bilingual (English / العربية)** with proper RTL layout, mirrored navigation and localized dates. Your choice is remembered.
- 🌙 **Light & Dark themes** with an animated circular wipe on desktop and a smooth instant blend on mobile. No theme flash on load.
- 🛰️ **Animated hero** with orbiting skill tiles and a staggered intro.
- 💼 **Project case studies** for Lahza, Beytify, BloodDO, MetroStation, Rawh, Pinnday and MI Learn, with links to live apps and stores.
- 🎬 **Scroll-triggered reveals** tuned to fire as elements enter the viewport, so scrolling stays smooth even on phones.
- 📱 **Fully responsive** with a dedicated mobile layout, glass hamburger menu and touch-friendly controls.
- ♿ **Accessible** semantic markup, focus states, reduced-motion support and theme-aware contrast.

---

# 📸 Screenshots

## 🖥️ Desktop

<img src="screenshots/desktop-hero-light.jpg" width="100%" alt="Desktop hero, light theme"/>

<img src="screenshots/desktop-hero-ar-dark.jpg" width="100%" alt="Desktop hero, Arabic RTL"/>

## 💼 Projects

<img src="screenshots/desktop-projects-dark.jpg" width="100%" alt="Projects section"/>

## 📱 Phone

<img src="screenshots/phone-side-by-side.jpg" width="100%" alt="Phone, English and Arabic side by side"/>

---

# 🏗️ Project Structure

```
portfolio/
├── index.html        # Markup, styles and layout, all in one page
├── app.js            # Animations, theme logic, navigation and interactions
├── i18n.js           # English and Arabic copy, translations and RTL handling
├── vercel.json       # Clean URLs on Vercel
├── fonts/            # Self-hosted fonts (Thmanyah Sans and friends)
├── img/              # Project covers and artwork
├── screenshots/      # Site screenshots used in this README
└── icons, favicons   # The MI mark in every size
```

---

# 🛠️ Tech Stack

| Layer | Tools |
| --- | --- |
| Structure | HTML5, semantic and accessible |
| Styling | CSS3 with custom properties and the View Transitions API |
| Logic | Vanilla JavaScript, zero dependencies |
| Design | Figma |
| Hosting | Vercel |

## 🎨 Typography

- **Space Grotesk** for English UI and headings
- **Instrument Serif** for English accent italic
- **Blaka** for the signature name mark
- **Thmanyah Sans** for Arabic (with the `ss01` stylistic set), Cairo as fallback

---

# 🚀 Getting Started

It's a static site, so any static server works:

```bash
# Python
python3 -m http.server 8080

# or Node
npx serve .
```

Then open http://localhost:8080.

---

# ☁️ Deployment

Hosted on [Vercel](https://vercel.com). Pushing to the connected branch (or running `vercel deploy --prod`) ships a new production build. `vercel.json` takes care of clean URLs.

---

# 👨‍💻 Developer

**Mohamed Ismail** · Flutter Developer, UI/UX Designer and Technical Instructor

- 🌐 Portfolio: [mohamed-ismail-dev.vercel.app](https://mohamed-ismail-dev.vercel.app)
- 🐙 GitHub: [@mohamedismail-dev](https://github.com/mohamedismail-dev)

---

<div align="center">

Made with ❤️ by Mohamed Ismail

© 2026 Mohamed Ismail

</div>
