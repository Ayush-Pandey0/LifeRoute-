# LifeRoute — Design & Architecture Decisions

This document outlines the core technical, design, and architectural decisions made for the **LifeRoute** landing page.

---

## 1. Technology Stack
* **Vite + React 19:** Chosen for ultra-fast Hot Module Replacement (HMR) and modular frontend construction.
* **Tailwind CSS v4:** Selected for modern styling, using `@import "tailwindcss"` and the new `@theme` configuration to define tokens directly in CSS rather than a JS configuration file.
* **Framer Motion:** Employed for premium scroll-linked micro-animations, staggering grid elements, and spatial transitions.
* **Lucide React:** Standardized vector icons for lightweight interface representation.
* **Oxlint:** Configured as the linting tool for rapid, Rust-based analysis, keeping dev loop latency to a minimum.

---

## 2. Design System & Aesthetics
* **Identity:** Designed as a high-end, editorial, "less but better" utility rather than a noisy dashboard.
* **Color Palette:**
  * `Ivory` (`#F4F0E7`): Primary canvas to create an organic, warm background.
  * `Obsidian` (`#171714`): Primary text color for sharp, readable contrast.
  * `Sage` (`#87927A`) & `Moss` (`#5F6B54`): Semantic greens representing learning and compounding effort.
  * `Sand` (`#DDD5C6`) & `Stone` (`#B8B0A1`): Neutral borders and secondary captions.
* **Typography:**
  * Display: `Outfit` for clean numbers and labels.
  * Serif: `Playfair Display` for headlines and key italic terms, emphasizing natural flow and human intent.
  * Body: `Plus Jakarta Sans` for body copy readability.
* **Containers:** Thin border lines (`border-sand`) and low-opacity backgrounds (`bg-sand/10`) define sections and elements, avoiding over-nested cards and dropshadow bloat.

---

## 3. Architecture & Routing
* **Single-Page Application (SPA) Structure:** The site is structured as a single continuous-scroll page partitioned into modular components: `Navbar`, `Hero` (featuring a mockup dashboard), `Trajectory` (vertical compound roadmap), `HowItWorks` (3-step methodology), `Insights` (sample analytical cards), and `FinalCTA`.
* **Smooth Navigation:** Utilizes element-level `scrollIntoView({ behavior: 'smooth' })` triggers instead of client-side routing, ensuring an immersive, unified path.
* **Interactive Mockups:** Features static-interactive components (like the schedule grid hover states and staggered entry charts) to demonstrate product functionality in pure frontend presentation without real backend state.

---

## 4. Animation Strategy
* **Staggered Entry:** Stagger timings are applied on lists (insights, steps, schedule blocks) to guide the user's eye and make the page feel alive.
* **Scroll-Triggered Reveals:** Central trajectory elements (like the dashed spine and milestones) trigger animations only when they enter the viewport (`whileInView`) to prevent performance overhead on initial load.
