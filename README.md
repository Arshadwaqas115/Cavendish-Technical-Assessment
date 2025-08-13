# Cavendish Cocktail Finder (PoC)

A fast, typed cocktail search app using **React + TypeScript + Vite**, **RTK Query**, **Tailwind + shadcn/ui (bundled)**, and **TheCocktailDB**.

## Run locally

```bash
npm i
npm run dev    # http://localhost:5173
```

## Build

```bash
npm run build && npm run preview
```

## Features
- 🔎 Debounced text search (≥3 chars)
- 🔤 First-letter filter (default **A**), combined with search
- ❤️ Favorites (localStorage) shown on top
- 🍹 Modal with full details (ingredients, instructions)
- 📊 Charts: Alcoholic vs Non-Alcoholic (bar), Top glass types (pie)
- 🔗 URL-synced filters (`?letter=X&q=term`)
- ⚡ RTK Query caching, loading/empty/error states
- 📱 Responsive layout

## Notes
- shadcn/ui primitives used are included inline under `src/components/ui` so you **don’t** need to run the shadcn CLI.
- No API key required for TheCocktailDB endpoints used.
- Tests: Vitest + RTL + MSW. Run with `npm test`.
