# TODO - Navatech Security (NS) Futuristic Cybersecurity Website

## Step 1: Baseline verification
- [x] Repo already contains Landing page sections (Hero/Stats/ThreatFeed/Services/Features/Footer) and navbar.
- [x] ThreatFeed and ACTIVE indicator / scanning line animations exist.

## Step 2: CSS refactor (separate CSS per component)
- [ ] Create component-level CSS files under `src/styles/` for:
  - Hero, StatsCards, ThreatFeed, Services, Features, Footer
- [ ] Move/duplicate relevant styles from `src/styles/Landing.css` into these new files.
- [ ] Update each component to import its own CSS instead of `Landing.css`.

## Step 3: Navbar + anchors
- [ ] Ensure navbar links match spec (Home, Services, Threat Feed, Contact).
- [ ] Add landing anchors/ids for Threat Feed + Contact and ensure navbar/mobile menu scrolls smoothly.

## Step 4: Visual polish
- [ ] Upgrade premium neon/glass styling (neon borders, hover lift, glow pulses, gradients).
- [ ] Ensure fullscreen hero + particle background movement.
- [ ] Add/confirm scroll reveal animations + custom scrollbar.

## Step 5: Tailwind avoidance
- [ ] Ensure no Tailwind CSS utilities are required for landing page styling.
- [ ] Remove Tailwind import usage if present for landing.

## Step 6: Testing
- [ ] Run `npm run dev` and verify responsiveness + animations.
- [ ] Run `npm run build` (if available) and fix any issues.

