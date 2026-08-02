import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@nda/react";
import { App } from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider global defaultTheme="light">
      <App />
    </ThemeProvider>
  </StrictMode>,
);
