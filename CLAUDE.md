# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install        # install dependencies
npm run dev        # start Vite dev server at http://localhost:5173/ai_workshop_assets/
npm run build      # type-check (tsc) then build to dist/
npm run preview    # preview the production build locally
```

## Architecture

**Stack:** React 18 + TypeScript + Vite + Tailwind CSS. Static site only — no backend, no API calls, no SSR.

**Deployment:** GitHub Actions (`.github/workflows/deploy.yml`) builds on push to `main` and deploys `dist/` to GitHub Pages at `https://kwan-happy.github.io/Lemongrass-Kitchen-menu/`. The GitHub repo **Settings → Pages → Source** must be set to **GitHub Actions**.

**`vite.config.ts` base** is `/Lemongrass-Kitchen-menu/` — all public asset URLs in components must be prefixed with `import.meta.env.BASE_URL` (e.g. `` `${import.meta.env.BASE_URL}images/foo.jpeg` ``).

## Data Layer

Menu data has two tiers:

1. **`src/data/menu-raw.ts`** — human-editable simplified format (Chinese only). This is what restaurant staff maintain: each item has `category`, `name`, `options` (price strings), `tags`, `image` (filename or `null`), `emoji`, `note`.

2. **`src/data/menu-i18n.ts`** — the fully expanded 4-language format consumed by React components. All text fields (`names`, price `label`, `note`, `desc`) are `{ zh, en, ja, ko }` objects. When items are added to `menu-raw.ts`, corresponding entries must be added here with translations.

**`src/data/tags.ts`** — tag code → `{ icon, labels: I18nString }` map. Only codes defined here (`R 1 2 3 P B L V H`) are valid; never infer tags from item names.

**`src/data/site-info.ts`** — store name, dining rules, category labels, and language button labels, all as `I18nString`.

## Language System

`LanguageContext` (defined in `src/hooks/useLanguage.ts`) holds the active `Language` (`'zh' | 'en' | 'ja' | 'ko'`). `App.tsx` owns the state via `useLanguageState()` and wraps the tree in `<LanguageContext.Provider>`. All components call `useLanguage()` to read the current language and index into `I18nString` objects.

## Images

Food photos live in `public/images/`. The `image` field in `menu-i18n.ts` holds just the filename (e.g. `'炸豆腐.jpeg'`). When `image` is `null`, the item's `emoji` is rendered instead. Lazy loading is applied to all `<img>` tags.

## Mobile-only Design

Target viewport: **375 px wide**. No responsive breakpoints for tablet or desktop are needed. The `body` in `index.css` is capped at `max-width: 480px; margin: 0 auto`.

## Sticky UI Structure

```
<sticky top-0>
  <LanguageSwitcher>   ← language tabs
  <CategoryNav>        ← category jump links (smooth scroll to #section-{category})
</sticky>
```

Category section anchors use `id="section-{category}"` with `scroll-mt-24` to clear the sticky bar.
