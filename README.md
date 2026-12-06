# Eco-Flow Dual-Mode Water-Saving Mechanical Faucet — 3D CAD Teardown & Engineering Simulator

An interactive 3D CAD engineering teardown, mechanical actuation simulator, and product presentation web application showcasing the **Eco-Flow Dual-Mode Water-Saving Mechanical Faucet** invented by **Ali Aoussedj** (Algeria).

---

## Exhibition Context & Intellectual Property

- **Inventor:** **Ali Aoussedj** — Algeria
- **Patent Status:** Patent application filed with **INAPI** (*Institut National Algérien de la Propriété Industrielle*)
- **Exhibition Presentation:** Prepared for presentation with **INAPI** (*Institut National Algérien de la Propriété Industrielle*) and **Université Batna 1 — El Hadj Lakhdar**
- **Industrial & Partnership Objective:** Transforming this purely mechanical water-saving innovation into an industrializable, marketable product for residential, hospitality, mosque/ablution, institutional, and public applications under formal licensing or industrial partnership agreements.

---

## Key Engineering & Simulator Features

### 1. Interactive 3D CAD Teardown & Entry Assembly Animation
- **Cinematic Entry Assembly (`START`):** Clicking **START** (`START` / `DÉMARRER` / `ابدأ`) launches the 3D scene in an exploded state and smoothly animates every sub-assembly and internal part converging along its mechanical axis into the locked assembled state (`100% → 0%`), complete with dashed CAD alignment lines that fade cleanly as components seat into place. Immediately yields to any manual user interaction (slider drag, camera orbit, mode selection, or part inspection).
- **Axial Exploded-View Scrubber:** Smoothly scrub between **0% (Assembled)** and **100% (Exploded)** across **14 sub-parts** grouped into **6 interactive sub-assemblies** (`01`–`06`).
- **Render Modes:** Switch dynamically between **Solid PBR** (cast/brushed/machined AISI 304 stainless steel, machined brass, EPDM rubber, and water materials), **X-Ray Cutaway** (semi-transparent housing revealing internal piston, spring, and seal travel), and **CAD Wireframe**.
- **Camera Presets & Auto-Tour:** Instant camera framing presets (**`ISO`**, **`FRONT`**, **`SIDE`**, **`TOP`**) plus an automated **Auto-Tour** cycling through actuation, X-ray cutaway, and full teardown.
- **Interactive Callout Pins & Part Inspector Drawer:** Clickable 3D-projected callout pins (`01`–`06`) and a responsive **Part Inspector** drawer detailing material grades, surface finishes, dimensions, engineering function, and sub-component breakdowns.

### 2. Dual-Mode Mechanical Simulation
- **Mode 1 — Single-Hand Push Actuation:** Simulates back-of-hand or wrist contact deflecting the vertical paddle (`-Z`), compressing the return spring, opening the hydraulic valve, and shutting water flow off immediately upon release to prevent waste and avoid re-contaminating clean hands.
- **Mode 2 — Continuous Flow Mode:** Side control lever latches the internal valve stem open for hands-free continuous flow during ablution (`Wudu`) or container filling without sustained hand pressure.
- **3D CAD Hand Guide:** Toggleable translucent CAD hand guide demonstrating real-world wrist/back-of-hand push actuation in Mode 1.

### 3. Product Benefits & Full-Screen Presentation (`EXPLORE FEATURES`)
Accessible directly beside **START** on the opening screen, the full-screen **`EXPLORE FEATURES`** view animates product benefits, highlighted key takeaways, and commercial partnership points one by one with calm **auto-scrolling** (and an **`AUTO-SCROLL: ON / OFF`** plus **`STEP-BY-STEP / SHOW ALL`** control that immediately respects manual scrolling or touch interaction):
- **50–70% Water Flow Reduction:** Immediate shut-off upon hand release paired with a `3.5–4.5 L/min` flow-regulating aerator (compared to `8–15 L/min` conventional open taps).
- **Dual-Mode Operation in One Unit:** Instant push actuation for everyday washing plus continuous side-lever flow for ablution (`Wudu`) and container filling.
- **Hygiene & Integrated Draining Soap Dish:** Back-of-hand/wrist actuation prevents actuator re-contamination, paired with an integrated flat-base stainless steel soap dish with a gravity drainage spout to eliminate standing water and soap mush.
- **Long Service Life & Easy Maintenance / Installation:** Engineered for years of reliable service with virtually zero routine maintenance; straightforward access for quick rubber seal/gasket (`O-ring` / washer) replacement when needed and simple, practical installation.
- **Zero Electricity & Pure Mechanical Reliability:** 100% mechanical design requiring no power supply, batteries, or electronic sensors—unaffected by power outages or solenoid valve clogging from hard water.
- **Safe & Durable Construction:** Lead-free `304L` / `316L` (`AISI 304`) stainless steel construction with `EPDM` seals rated for hot and cold water service with zero plating peel or corrosion.
- **Institutional & Environmental Scenario Impact *(Modeling Scenarios)*:** Scenario modeling estimates project approximately `142.4 m³/year` saved per unit (modeling a `9.0 L` vs. `2.5 L` ablution scenario) and over `2.09 million m³/year` at `5%` institutional adoption across a `593,532`-unit model. *Note: These figures represent scenario modeling estimates rather than laboratory prototype measurements.*

### 4. Opening Exhibition Splash & Trilingual Experience (`EN` / `FR` / `AR`)
- **Animated Opening Exhibition Card:** Features institutional badges for **INAPI** and **Université Batna 1 — El Hadj Lakhdar**, a continuous typewriter reveal for **"By Ali Aoussedj"** (`Par Ali Aoussedj` / `بواسطة علي عوسج`), and a synchronized portrait unmask when the inventor credit completes.
- **Full Trilingual Localization & Automatic LTR/RTL:** Seamless switching between **English (`EN`)**, **French (`FR`)**, and **Arabic (`AR`)** with automatic `LTR` / `RTL` layout adaptation across the splash screen, 3D HUD, Part Inspector, and full-screen features presentation.
- **Browser & Mobile Polish:** Dynamic localized `document.title`, custom inline SVG CAD valve favicon, and a responsive, non-overlapping mobile/tablet/desktop HUD with safe-area padding and collapsible controls.

---

## Tech Stack

- **UI Framework:** React 19 + TypeScript
- **3D Rendering:** Three.js (`three`), React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`)
- **Styling & Icons:** Tailwind CSS v4 (`@tailwindcss/vite`), Lucide Icons (`lucide-react`)
- **Build & Tooling:** Vite 8, `tsx`

---

## Project Structure

```text
.
├── index.html                           # Entry HTML, custom inline SVG favicon, dynamic title target
├── metadata.json                        # App metadata
├── package.json                         # Dependencies and npm scripts
├── public/
│   └── assets/aistudio/                 # Inventor portrait & INAPI / Université Batna 1 logos
└── src/
    ├── App.tsx                          # Root state, WebGL detection, entry assembly animation, camera & mode state
    ├── main.tsx                         # React DOM mount
    ├── index.css                        # Tailwind CSS v4 setup, CAD animations, RTL & safe-area styles
    ├── components/
    │   ├── ExhibitionIntroOverlay.tsx   # Opening splash card, logos, typewriter credit & portrait unmask
    │   ├── FeaturesFullscreenView.tsx   # Full-screen EXPLORE FEATURES presentation with step-by-step & auto-scroll
    │   ├── CadHud.tsx                   # Responsive top controls, Part Inspector drawer & bottom teardown dock
    │   ├── CalloutPinsLayer.tsx         # 3D-to-2D projected callout pins (01–06)
    │   ├── FaucetAssembly.tsx           # Full procedural 3D faucet assembly, guide lines, water flow & animation loop
    │   ├── CadHandGuide.tsx             # 3D CAD wireframe hand guide for Mode 1 push actuation
    │   ├── CameraRig.tsx                # OrbitControls, ambient intro orbit & smooth camera goal transitions
    │   └── StudioStage.tsx              # Studio lighting, environment & CAD floor stage
    ├── data/
    │   └── assemblyData.ts              # Sub-assembly definitions, explode vectors, anchors & camera presets
    ├── i18n/
    │   └── translations.ts              # Complete EN / FR / AR translations & RTL/LTR metadata
    └── three/
        ├── proceduralGeometries.ts      # Procedural Three.js CAD geometries for all 14 mechanical parts
        └── proceduralMaterials.ts       # Procedural PBR textures & materials (stainless steel, brass, EPDM, water)
```

---

## Local Setup & Commands

### Prerequisites
- **Node.js** (v18+ recommended) and **npm**

### Install Dependencies
```bash
npm install
```

### Run Development Server
Starts the Vite dev server on `http://localhost:3000`:
```bash
npm run dev
```

### Type-Check & Production Build
Verify TypeScript types and build the production bundle into `dist/`:
```bash
npm run lint
npm run build
```

### Preview Production Build
```bash
npm run preview
```
