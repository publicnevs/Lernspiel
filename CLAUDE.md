# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server (Vite HMR)
npm test          # Run all tests once (Vitest)
npm run test:watch  # Watch mode
npm run build     # TypeScript check + production build
npm run lint      # ESLint
```

## Architecture

**Einheiten-Master** is a German educational web app for learning unit conversion (Länge, Masse, Fläche, Volumen, Flüssigkeit). Children sort or match measurement circles on a game field.

### Data flow

```
src/engine/units.ts       → unit definitions, all baseValues in the smallest unit
src/engine/converter.ts   → convert(value, fromUnit, toUnit)
src/engine/levelGen.ts    → generateLevel(category, mode) → Circle[]
src/store/gameStore.ts    → Zustand store (phase, circles, lives, score, timer)
src/screens/             → HomeScreen / GameScreen (routed by phase in App.tsx)
src/components/          → Header, GameField, CircleItem, FeedbackOverlay
```

### Key invariants

- **All unit `baseValue`s** are the numeric quantity expressed in the *smallest* unit of the category (e.g. `km` has `baseValue: 1_000_000` because 1 km = 1 000 000 mm). Conversion: `value * from.baseValue / to.baseValue`.
- **Mode 1 (Sortieren)**: click circles smallest→largest `trueBaseValue`. Wrong click → lose 1 heart. 0 hearts → `phase: 'result'`.
- **Mode 2 (Paare finden)**: 5 category-label circles + 5 value circles sharing `pairId`. Click two matching → removed. Mismatch → lose 1 heart.
- **Spawn algorithm**: `GameField.tsx` runs up to 200 random placement attempts per circle before falling back to a grid. Field dimensions come from a `ResizeObserver`.
- **Animations** are pure CSS keyframes defined in `src/index.css`; toggled via Tailwind utility classes (`animate-shake`, `animate-pop-in`, `animate-fade-out`).

### Tech stack

- React 19 + TypeScript (`verbatimModuleSyntax` — always use `import type` for type-only imports)
- Tailwind CSS v4 via `@tailwindcss/vite`
- Zustand for game state
- Vitest + jsdom + `@testing-library/react` for tests
- `vite.config.ts` imports `defineConfig` from `vitest/config` (not `vite`) so the `test` block is typed correctly
