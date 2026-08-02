# @nda/react

React components for the NDA Design System.

## Install

```bash
npm install @nda/react @nda/tokens react react-dom
```

## Usage

```tsx
import { ThemeProvider, Button, TextField } from "@nda/react";
import "@nda/react/styles.css"; // includes @nda/tokens

export function App() {
  return (
    <ThemeProvider>
      <TextField label="Email" type="email" />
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
