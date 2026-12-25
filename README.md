# Shubham Jadhav - Photographer Portfolio

React (Vite) + Tailwind CSS v4 + React Three Fiber + drei + GSAP ScrollTrigger + Framer Motion.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # serve the build
```

Install commands used to create this project:

```bash
npm i react react-dom three @react-three/fiber @react-three/drei gsap framer-motion
npm i @fontsource-variable/fraunces @fontsource-variable/inter
npm i -D vite @vitejs/plugin-react tailwindcss @tailwindcss/vite
```

## Folder structure

```
public/photos/        placeholder photos (SVG) - replace with real JPG/WebP
src/
  data.js             ALL text, prices, links and photo paths
  App.jsx             page order + device profile + GSAP scroll reveal
  main.jsx            entry, fonts, MotionConfig (reduced motion)
  index.css           Tailwind + theme colours/fonts
  lib/gsap.js         registers GSAP + ScrollTrigger once
  hooks/
    useDeviceProfile  WebGL check, mobile/low-power tier, reduced-motion
    useInView         is an element on screen (pauses 3D when it is not)
    useReveal         GSAP fade-up for every [data-reveal] element
  components/         Navbar, Hero, Gallery, GalleryCard, Lightbox, About,
                      Services, Process, Contact, Footer, Button, SectionHeading,
                      HeroFallback, CameraFallback, SceneBoundary
  three/              HeroScene, PhotoRing, CameraScene, CameraModel (lazy-loaded)
```

## Replace content

- Photos: copy files into `public/photos/` and change the `src` values in `src/data.js`.
- Texts, prices, filters, social links, contact email: all in `src/data.js`.
- Colours and fonts: `@theme` block in `src/index.css`.

## Who animates what (never both on one element)

| Library | Animates |
| --- | --- |
| GSAP | Hero title/tagline/button wrapper, every `[data-reveal]` wrapper, 3D camera rotation value |
| Framer Motion | Buttons, gallery cards (filter + layout), filter pill, lightbox, mobile menu |

Gallery cards: the outer `<li>` is Framer (filter), the inner `<button>` is Framer (tilt). GSAP never touches them.

## Performance and accessibility

- Three.js code is loaded with `React.lazy` only when needed; the camera scene loads 300px before it is visible.
- 3D rendering pauses (`frameloop="never"`) while scrolled out of view.
- Phones / low-core / low-memory devices ("lite"): lower pixel ratio, no antialias, no particles, no mouse follow.
- No WebGL (or WebGL crash): 2D photo strip and SVG camera are shown.
- `prefers-reduced-motion`: no GSAP animations, no auto-spin, no floating, no tilt, Framer Motion disabled via `MotionConfig`.
