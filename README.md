# NDA Design System

shadcn/ui design system for NDA products — preset `b5J5QtDBQ`, React components, Storybook, and docs.

## Packages

| Package | Name | Description |
|---------|------|-------------|
| React | [`@nda/react`](./packages/react) | Full shadcn component set (nova / zinc / blue / Lucide) |
| Tokens | [`@nda/tokens`](./packages/tokens) | Legacy token package (optional) |
| Docs | [`@nda/docs`](./apps/docs) | Lightweight gallery powered by `@nda/react` |

## Quick start

```bash
npm install
npm run build
npm run storybook
```

- **Storybook:** `npm run storybook` → http://localhost:6006  
- **Docs site:** `npm run dev` → http://localhost:5173

## Preset

`@nda/react` is initialized with shadcn preset **b5J5QtDBQ**:

- Style: nova  
- Base color: zinc  
- Theme: blue  
- Radius: small  
- Font: Inter  
- Icons: Lucide  

## Scripts

| Command | Action |
|---------|--------|
| `npm run build` | Build all packages |
| `npm run dev` | Start the docs app |
| `npm run storybook` | Start Storybook for `@nda/react` |
| `npm test` | Run package tests |

## License

MIT

