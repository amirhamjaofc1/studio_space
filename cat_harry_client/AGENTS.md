<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## StudioSpace Project Conventions

- **Language & Tooling:** Next.js 16 (App Router) with JavaScript (`.js`/`.jsx`), Tailwind CSS v4, and Biome (`npm run lint`, `npm run format`).
- **UI Primitives (`base-nova`):** shadcn/ui is configured with `"style": "base-nova"` (`@base-ui/react`) in `components.json`. Installed primitives in `src/components/ui/`: `button`, `dropdown-menu`, `avatar`, `sheet`, `input`, `separator`, `badge`.
  - Use Base UI's `render={<Link href="..." />}` prop (and `nativeButton={false}` on `Button` when rendering an anchor/link) instead of Radix's `asChild`.
- **Animations:** `motion` (`motion/react`) is installed. All pages are wrapped in `<MotionConfig reducedMotion="user">` inside `src/components/layout/LayoutShell.jsx`.
- **Global Layout Components (`src/components/layout/`):**
  - `BrandLogo.jsx` — StudioSpace geometric aperture/spotlight SVG + wordmark.
  - `ThemeToggle.jsx` — Accessible dark/light mode toggle persisting `.dark` class via `localStorage` (`"studiospace-theme"`) with an inline pre-hydration script in `src/app/layout.js`.
  - `Navbar.jsx` — Sticky scroll-compacting header with `layoutId` active route indicator, unauthenticated/authenticated dropdown states (click + hover-intent), and mobile `Sheet` drawer.
  - `Footer.jsx` — Staggered `whileInView` 4-column footer with modern X SVG, quick links, studio categories, and `AnimatePresence` newsletter form.
  - `LayoutShell.jsx` — Client shell integrated in `src/app/layout.js` (includes a temporary bottom-right auth preview switcher for testing Logged Out vs. Logged In states).
- **Home Page & Data Layer (`src/components/home/`, `src/lib/`):**
  - `swiper` (Swiper.js) powers `HeroSlider.jsx` (3 slides, fade transitions, autoplay, CTAs to `/studios`).
  - `mongodb` driver is configured in `src/lib/mongodb.js` and `src/lib/studios.js` (`getFeaturedStudios()` uses `.limit(6)`). When `MONGODB_URI` is unset (see `.env.example`), it falls back to 6 dummy studio records.
  - `next.config.mjs` allows `images.unsplash.com` in `images.remotePatterns`.
  - Home sections in `src/components/home/`: `HeroSlider.jsx`, `FeaturedStudios.jsx`, `StudioCategories.jsx`, `HowBookingWorks.jsx`, `HostGuarantee.jsx`.
- **Learning Log (`mylearn.txt`):** Always update `mylearn.txt` whenever new packages, components, or features are added so the developer can track what was added, where, why, and official docs links.
- **Auth UI Routes (`src/components/auth/`, `src/app/login/`, `src/app/register/`):**
  - `AuthShell.jsx` — Shared card shell, inline error alert (`AnimatePresence`), and `GoogleIcon` / `GitHubIcon` SVGs.
  - `src/app/login/page.js` & `src/app/register/page.js` — Full UI + client-side password validation (Uppercase, Lowercase, >= 6 chars on Register). Auth handlers are intentionally stubbed with step-by-step **Better Auth** (`authClient`) TODO comments; Forgot Password and email verification flows are intentionally omitted.
