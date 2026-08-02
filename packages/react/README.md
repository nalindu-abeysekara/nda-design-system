# @nda/react

NDA Design System React components — shadcn/ui with preset `b5J5QtDBQ` (nova / zinc / blue / Lucide).

## Install

```bash
npm install @nda/react react react-dom
```

## Usage

```tsx
import { ThemeProvider, Button, Input } from "@nda/react";
import "@nda/react/styles.css";

export function App() {
  return (
    <ThemeProvider>
      <Input placeholder="Email" />
      <Button>Continue</Button>
    </ThemeProvider>
  );
}
```

## Development

```bash
npm run storybook -w @nda/react
npm test -w @nda/react
```

Theme toggle in Storybook uses the shadcn `.dark` class.

## Preset

Initialized with:

```bash
npx shadcn@latest init --preset b5J5QtDBQ
npx shadcn@latest add --all
```
