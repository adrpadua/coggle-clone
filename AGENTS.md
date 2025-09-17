# Repository Guidelines

## Project Structure & Module Organization
- Source lives in `src/`; `main.tsx` boots React StrictMode and mounts `MindMap` from root-level `index.tsx`.
- Styling relies on Tailwind; `src/index.css` includes base directives. Update `tailwind.config.js` when adding design tokens.
- Build artifacts land in `dist/`. Avoid editing generated files. Entry HTML is `index.html`.
- Shared utilities or hooks should go into new subfolders under `src/` (e.g. `src/hooks/drag.ts`). Keep components colocated with their styles.

## Build, Test, and Development Commands
- Install dependencies with `npm install`.
- `npm run dev`: launches the Vite dev server with hot module replacement.
- `npm run build`: type-checks via `tsc --noEmit` then produces a production bundle in `dist/`.
- `npm run preview`: serves the latest build for local smoke testing.

## Coding Style & Naming Conventions
- TypeScript + React functional components; prefer hooks and derived state over class patterns.
- Use 2-space indentation; props/state stay camelCase while components/interfaces use PascalCase.
- Favor declarative state updates (`setNodes(prev => ...)`) and memoize heavy callbacks with `useCallback`.
- Tailwind utility classes go inline; extract repeated combos into `@apply` blocks in `src/index.css`.

## Testing Guidelines
- Automated tests are not yet configured. Introduce Vitest + React Testing Library when adding specs.
- Store tests next to source (`src/node/node.test.tsx`) using the `*.test.ts(x)` suffix.
- Cover critical flows: node creation/removal, drag interactions, zoom/pan behavior. Run `npm run build` for type safety until a runner exists.

## Commit & Pull Request Guidelines
- Git history is minimal; adopt Conventional Commit prefixes (`feat:`, `fix:`, `chore:`) in imperative mood, ≤72-char subjects.
- PRs should describe UI/UX changes, include before/after screenshots for visual tweaks, link related issues, and note dependency or config updates.
- Ensure `npm run build` passes before requesting review and mention manual verification steps performed.

## Configuration Tips
- Store client-facing secrets in `.env` with the `VITE_` prefix (e.g. `VITE_SUPABASE_URL`) so Vite exposes them at build.
- Re-run `npx tailwindcss init` only when extending the design system; commit updates to `tailwind.config.js` alongside affected components.
