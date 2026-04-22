# IT Simple Solutions Inc. | Cinematic Web Portal

Welcome to the official repository for the **IT Simple Solutions Inc.** website. This project is a masterclass in modern, high-tech cinematic web design, built from the ground up to deliver an immersive, premium user experience without the bloat of heavy frontend frameworks.

## 🌟 Key Features

- **Cinematic WebGL Background:** A highly optimized, hardware-accelerated 3D cyber-particle universe powered by `Three.js` that tracks physical mouse movements to create stunning parallax depth.
- **Asymmetrical Bento Box Grid:** A fluid, fully responsive, and highly polished grid layout that dynamically scales imagery and typography to create a curated, editorial feel.
- **Magnetic Micro-Interactions:** Buttons and layout cards utilize advanced JavaScript math to physically tilt and pull toward the user's cursor, accompanied by dynamic radial glares.
- **Seamless Page Routing:** A custom vanilla JavaScript router intercepts standard page navigation, creating a dark, cinematic fade-out/fade-in effect that mimics expensive Single Page Applications (SPAs) while retaining perfect SEO.
- **Cinematic Glassmorphism:** Custom modals, mobile menus, and navigation bars utilize deep background blurs and muted opacities to ensure content pops without clashing with the 3D environment.

## 🛠 Tech Stack

- **Core:** Vanilla HTML5, CSS3, ES6 JavaScript
- **3D Engine:** [Three.js](https://threejs.org/) (Loaded via CDN)
- **Typography:** Google Fonts (*Space Grotesk*, *Inter*, *Outfit*)

## 🏗 Architecture & Engineering Principles

This codebase was strictly engineered to adhere to enterprise-grade software principles:

1. **D.R.Y. (Don't Repeat Yourself):**
   - The UI completely avoids copy-pasted HTML blocks. The Navigation Header and the Quotation Form Modal are dynamically constructed and injected into the DOM at runtime via `js/components.js`.
2. **S.O.L.I.D. Principles:**
   - The core logic in `js/main.js` is fully object-oriented. Every feature is isolated into its own single-responsibility ES6 Class (e.g., `class CinematicWebGLBackground`, `class PageTransitionController`).

### Folder Structure

```text
/
├── index.html          # Home Page
├── products.html       # Products Showcase
├── contact.html        # Interactive Contact & Map
├── updates.html        # Editorial News Layout
├── /css
│   └── style.css       # Core styling, variables, animations, and responsive media queries
├── /js
│   ├── components.js   # D.R.Y. Component injection (Nav/Modal)
│   └── main.js         # S.O.L.I.D. Core interactivity engine
└── /assets
    └── /images         # Optimized static imagery and logos
```

## 🚀 Setup & Execution

Because this project is built entirely with vanilla technologies and CDN imports, there are absolutely no `npm install` or build steps required.

1. Clone the repository.
2. Open the directory in your preferred IDE (e.g., VS Code).
3. Start a local server (e.g., using the "Live Server" extension).
4. Navigate to `index.html` to experience the site.