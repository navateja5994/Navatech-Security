# Navatech Security (NS) — Frontend

Premium dark-themed React + Vite frontend for Navatech Security (NS).
This project demonstrates a modern, futuristic cybersecurity UI using React functional components and plain CSS (no Tailwind, Bootstrap, or Material UI).

## Features
- Dark, neon-blue & purple cyber UI
- Glassmorphism cards, gradient backgrounds
- Hero, Stats, Threat Feed, Services, Features, Footer
- Responsive, animated, and accessible components
- Plain CSS organized per-component in `src/styles`

## Quick start
Requirements: Node.js (16+ recommended) and npm

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Open the app: http://localhost:5173/ (Vite may pick another port if 5173 is in use)

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run lint checks:

```bash
npm run lint
```

## Structure
- `src/components` — UI components and sections
- `src/pages` — route pages used by React Router
- `src/styles` — CSS files, one per component/section + `global.css`
- `src/layouts` — `AppShell` layout and background animations

## Styling notes
- All styles are plain CSS; avoid adding Tailwind utility classes.
- Use `.ns-` semantic prefixes for components and utilities.
- Colors and design tokens live in `src/styles/global.css` (`:root`).

## Deployment
Standard static-site hosting works (Vercel, Netlify, GitHub Pages). For Vercel or Netlify:

1. Push repository to Git provider.
2. Connect the repo in the hosting dashboard.
3. Set build command: `npm run build` and publish directory: `dist`.

Optional: If you serve behind a proxy or custom domain, configure rewrites to `index.html` for SPA routing.

## Next steps (suggested)
- Add CI workflow to run `npm run lint` and `npm run build` on push.
- Wire up auth and backend APIs for the Console route.
- Add unit/integration tests for key components.

If you want, I can add a `README` section with recommended Vercel/Netlify settings, or scaffold a basic GitHub Actions CI workflow — which would you prefer?
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
