# NDA Design System

Token-first design system for NDA products — foundations, React components, and living documentation.

## Packages

| Package | Name | Description |
|---------|------|-------------|
| Tokens | [`@nda/tokens`](./packages/tokens) | Design tokens (color, type, space, radius, elevation) as CSS + JS |
| React | [`@nda/react`](./packages/react) | Accessible React primitives built on the tokens |
| Docs | [`@nda/docs`](./apps/docs) | Component gallery and usage guidelines |

## Quick start

```bash
npm install
npm run build
npm run dev
```

- **Docs site:** `npm run dev` → http://localhost:5173  
- **Storybook:** `npm run storybook`

## Design principles

1. **Tokens first** — visual decisions live in `@nda/tokens`; components only consume semantic tokens.
2. **One job per component** — primitives stay small; compose for product UI.
3. **Accessible by default** — keyboard, focus, and contrast are part of the contract.
4. **Mode-aware** — light and dark themes share the same semantic token names.

## Token layers

```
Primitive  →  Semantic  →  Component
 (raw)        (intent)     (usage)
```

Example: `color.blue.500` → `color.action.primary` → `Button` background.

## Scripts

| Command | Action |
|---------|--------|
| `npm run build` | Build all packages |
| `npm run tokens:build` | Rebuild token CSS/JS outputs |
| `npm run dev` | Start the docs app |
| `npm run storybook` | Start Storybook for `@nda/react` |
| `npm test` | Run package tests |

## License

MIT
