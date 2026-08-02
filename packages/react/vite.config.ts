import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
    },
  },
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      formats: ["es"],
      fileName: () => "index.js",
    },
    rollupOptions: {
      external: (id) => {
        if (id.endsWith(".css")) return false;
        return (
          id === "react" ||
          id === "react/jsx-runtime" ||
          id === "react-dom" ||
          id === "react-dom/client" ||
          (!id.startsWith(".") && !id.startsWith("/") && !id.startsWith("@/"))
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
