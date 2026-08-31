# MUREC Homepage Redesign

A frontend redesign of the MUREC (Madhusudan Urban Real Estate Collection) homepage, inspired by the dark luxury aesthetics and 3D web presentation of Timeless.club.

Built for the Frontend Developer assignment.

---

## Technical Stack & Architecture

- **React 18 & Vite** for project setup and fast HMR
- **Three.js & @react-three/fiber** for interactive 3D WebGL scenes and building inspector
- **Tailwind CSS v4 & CSS Modules** for layout and custom design tokens
- **Framer Motion** for smooth scroll reveals and UI transitions
- **Lucide Icons & Canvas Confetti** for micro-interactions

---

## Key Features & Highlights

1. **Interactive 3D WebGL Core**
   - Floating geometric architectural structure on the hero canvas reacting to mouse movement.
   - Interactive 3D Building Inspector with toggleable render, floorplan, wireframe modes, and day/night lighting.

2. **Timeless.club Inspired UI**
   - Dark onyx palette (`#070708`), gold accents (`#c5a059`), glassmorphism panels, custom ring cursor, and rotating border action buttons.

3. **Complete Content Integration**
   - Preserves all authentic content from MUREC: 78+ years legacy history, mission statement, living by principles, IGBC green design philosophy, partner quotes, and corporate contact info.

---

## Local Development Setup

### Requirements
- Node.js v18+
- npm or yarn

### Setup Commands

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev
```

The application runs locally at `http://localhost:5175/`.

### Production Build

```bash
npm run build
npm run preview
```

---

## Folder Structure

```
src/
├── components/
│   ├── CollectionViewer3D.jsx
│   ├── CustomCursor.jsx
│   ├── Footer.jsx
│   ├── Hero3DScene.jsx
│   ├── InquiryModal.jsx
│   ├── LegacyStatsSection.jsx
│   ├── Navbar.jsx
│   ├── PartnersSection.jsx
│   ├── PrinciplesSection.jsx
│   └── SustainabilitySection.jsx
├── App.jsx
├── index.css
└── main.jsx
```

