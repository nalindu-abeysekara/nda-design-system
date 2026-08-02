import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      formats: ["es"],
      fileName: () => "index.js",
    },
    rollupOptions: {
      external: (id) => {
        if (id === "@nda/tokens/css") return false;
        return (
          id === "react" ||
          id === "react/jsx-runtime" ||
          id === "react-dom" ||
          id === "@nda/tokens" ||
          id.startsWith("@nda/tokens/")
        );
      },
      output: {
        assetFileNames: "styles.css",
      },
    },
    cssCodeSplit: false,
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    globals: true,
  },
});
