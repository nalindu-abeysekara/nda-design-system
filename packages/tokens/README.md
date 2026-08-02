# @nda/tokens

Design tokens for the NDA Design System.

## Install

```bash
npm install @nda/tokens
```

## Usage

### CSS

```css
@import "@nda/tokens/css";

.button {
  background: var(--nda-color-action-primary);
  color: var(--nda-color-action-primaryFg);
  border-radius: var(--nda-radius-md);
}
```

### Theme switching

```html
<html data-theme="dark">
```

### JavaScript

```ts
import { semantic, cssVar } from "@nda/tokens";

semantic.light["color.action.primary"]; // "#246348"
cssVar("color.action.primary"); // "var(--nda-color-action-primary)"
```

## Source of truth

Edit `src/primitives.json` and `src/semantic.json`, then run:

```bash
npm run build -w @nda/tokens
```
