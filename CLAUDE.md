# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal portfolio site for Cristian Farias, built as a static Astro 4 site. Deployed to Netlify from the `main` branch (every push to `main` triggers a deploy).
Production URL: `https://cristianfarias-astro-portfolio.netlify.app/`.

Stack: Astro + Tailwind CSS + vanilla TypeScript/JS in `<script>` blocks (no React/Vue). pnpm is the package manager, though `package.json` scripts call `astro` directly.

## Commands

```sh
pnpm install        # install
pnpm dev            # dev server on localhost:4321
pnpm build          # production build to ./dist
pnpm preview        # preview the built site
pnpm astro check    # type-check Astro files
```

There is no test suite, no linter, and no formatter wired up — don't invent commands for them.

`astro check` currently reports 0 errors, 0 warnings and the editor's Problems panel is clean. Keep it that way: run `pnpm astro check` and `pnpm build` before committing.

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org/) — concise, lowercase, no trailing period. Format: `type(scope): subject`. Common types in this repo: `feat`, `fix`, `perf`, `chore`, `docs`, `refactor`. Split unrelated changes into separate commits.

**Subject line only by default — no body, no bullet list, no "why" paragraph.** The diff and the subject together should already explain the change. Only add a body when the change references something the diff cannot show (e.g. a specific incident, a constraint imposed elsewhere, a non-obvious tradeoff). If you find yourself restating what the diff shows, delete the body. Keep the subject under ~70 characters.

## Architecture

### i18n is the spine of the routing

Three locales: `en` (default, no prefix), `es` (`/es/`), `pt` (`/pt/`). Configured in `astro.config.mjs` and `src/i18n/ui.js`.

- All page text lives in `src/i18n/ui.js` as a single `ui` object keyed by locale, accessed via `useTranslations(lang)('key')` from `src/i18n/utils.js`.
- `getLangFromUrl(Astro.url)` reads the locale from the pathname; every component that renders text calls this directly rather than receiving `lang` as a prop.
- Locale-specific entry points (`src/pages/index.astro`, `src/pages/es/index.astro`, `src/pages/pt/index.astro`) are near-duplicates that import the same shared components — the components figure out the locale themselves. When adding a new section, no per-locale duplication is needed beyond translation keys.
- The root `index.astro` runs a client-side `navigator.language` redirect on first visit (gated by `sessionStorage.hasRedirected`).
- **Adding a locale** requires four edits: `languages` + `ui` in `src/i18n/ui.js`, the `locales` array in `astro.config.mjs` (and the sitemap `i18n.locales` map), and a new `src/pages/<locale>/index.astro`. Also add the locale to the `LANGS` array in `src/pages/404.astro`.

### 404 page

`src/pages/404.astro` is prerendered, so it cannot read request headers: **do not use `Astro.preferredLocale` or `Astro.request.headers` there** (the build warns about it). Instead, the page renders the content for every locale (`data-lang` wrappers, all hidden except the default) and an inline `<script>` shows the one matching `navigator.languages`, falling back to the default locale. The button links to the locale's home (`/`, `/es/`, `/pt/`). The `<head>` title/description use the default locale.

### Static assets and the base path

`output: 'static'`, deployed on Netlify at the domain root, so no `--base` flag is passed to `astro build`. Still, anything referenced by absolute path in client-rendered HTML must be prefixed with `BASE_URL` from `src/utils/constants.js` — see `src/components/Technologies.astro`, where every `iconRoute` is built as `${BASE_URL}/icons/...`. Astro's `<Image>` and bundler-resolved imports handle the base automatically; raw `src="/foo"` strings do not.

PDFs in `public/cvs/` are blocked from indexing via `astro-robots-txt`. A single `cristian-farias-cv.pdf` is served across all locales (the Hero "Download CV" button links to it).

### Scroll animations via `taos`

The `taos` library drives most scroll-in animations (the `taos:-translate-x-12.5 taos:opacity-0` classes). A few non-obvious pieces:

- `tailwind.config.mjs` (loaded by `src/styles/global.css` via `@config`) strips the `taos:` prefix from scanned content (`transform: (content) => content.replace(/taos:/g, '')`) so Tailwind generates the underlying utility classes, and registers `taos/plugin` which adds the `taos:` variant and the base `html.js :where([class*="taos:"]:not(.taos-init))` rule.
- `src/styles/global.css` keeps `!duration-[0ms]` and `!delay-[0ms]` alive via `@source inline(...)` (Tailwind v4's safelist replacement).
- `<script src="/taos.min.js" is:inline defer>` is loaded from `Layout.astro`. The file lives in `public/`, copied from `node_modules/taos/dist/taos.js` — bump it manually when upgrading taos.

Removing or reorganizing those config bits will silently break animations across the site.

### Image handling

`src/components/BlurImage.astro` wraps Astro's `<Image>` and shows a blurred placeholder (CSS `background-image`) while the full image loads.

- `img` is the image imported from `src/images/` (optimized by Astro's default sharp service at build time — commit the original high-quality file and let sharp compress it).
- `src` is a string used **only** to derive the placeholder: for `src="profile-pic.webp"` it loads `public/profile-pic-small.webp` (same extension as `src`, `-small` suffix). Create that ~32px companion in `public/` (made from the same crop as the full image) whenever you add a new image. Files in `public/` are not processed. If `src` is empty or the companion is missing, the image still renders, just without the blur.
- `classStyles` applies to the wrapper `<div>` (which has `overflow: hidden`, so it clips to circles/rounded shapes). `imgClass` applies to the `<img>` (default `w-full h-full object-cover`). Position/clip classes such as `image-right` belong on the wrapper only.
- Size sources for retina: the Hero profile photo renders at 156px (mobile) / 236px (`md:`), so keep the source at least ~480px square and cropped square with the face centered; the circle clips the corners.
- The `<img>` fades in via the `loaded` class, added by the script in `BlurImage.astro`.

### Component conventions

- Astro components only. Interactivity lives in inline `<script>` blocks at the bottom of each component (e.g. `Header.astro`, `ImageComparisonSlider.astro`, `Technologies.astro`).
- Section anchors used by the nav: `#about-me`, `#experience`, `#technologies` — keep these IDs stable and unique (one element per ID).
- Job entries are composed: `Experience.astro` → `DoubleImageExperienceContainer` → `BaseJobExperienceContainer` + `ImageComparisonSlider` + `ExperienceCard`. The `right={true|false}` prop flips layout direction and animation origin.
- Header: the language controls (`#desktop-language-dropdown-button`, `#mobile-language-dropdown-button`) are real `<button>`s and the `LanguageDropdown` is their sibling, never nested inside the button. The script toggles `hidden` and `aria-expanded`; the mobile menu closes via the X button, `#mobile-menu-backdrop`, a link click, or Escape.
- Use real form/interactive elements for accessibility: a `<label for>` must point to an existing form control `id`; otherwise use a `<span>` plus `aria-labelledby`.
- Tailwind v4 is wired via `@tailwindcss/vite` (in `astro.config.mjs`) plus `src/styles/global.css` imported from `Layout.astro`. The custom `blue` / `gray` / `slate` palette, `font-sans` (Inter variable), and `blob` / `background-scroll` animations live in `global.css` under `@theme` — prefer those tokens over arbitrary hex values to keep the design consistent.
- `tailwind.config.mjs` is reduced to the legacy bridge (content paths + `transform` + `taos` plugin) and is loaded via `@config` in `global.css`. Theme tokens belong in CSS, not the JS config.
- Prefer canonical Tailwind utilities over arbitrary values when an equivalent exists (`delay-100`, `duration-600`, `mx-1.25`, `max-w-85`), as flagged by Tailwind IntelliSense. `.vscode/settings.json` maps `*.css` to `tailwindcss` so `@theme`, `@source` and `@config` don't show "unknown at rule" warnings.

### TypeScript in Astro files

- i18n helpers and constants are plain `.js` files, so `getLangFromUrl` returns a loosely typed `lang`. Index with `lang as keyof typeof ui` (or `typeof languages`) instead of `ui[lang]`.
- In `<script>` blocks, type DOM lookups (`querySelectorAll<HTMLElement>(...)`, `getElementById(id)!`, `?.` for optional elements), annotate function parameters (no implicit `any`), and use `MouseEvent | TouchEvent` for drag handlers.
- Fontsource: import `@fontsource-variable/inter/index.css` rather than the bare package name (the bare import raises ts(2882)).

## Skills

`.agents/skills/` and `skills-lock.json` are managed by an external skills tool — don't hand-edit either. The local skill set covers Astro, Tailwind, accessibility, SEO, and TypeScript patterns relevant to this repo.