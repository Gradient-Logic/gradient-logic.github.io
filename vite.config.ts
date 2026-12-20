import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";
import { seoPrerenderPlugin } from "./seoPrerenderPlugin";
import { gaTagPlugin } from "./gaTagPlugin";

export default defineConfig({
  plugins: [react(), seoPrerenderPlugin(), gaTagPlugin()],
  base: "/",
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    outDir: "dist",
    sourcemap: true,
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL("./index.html", import.meta.url)),
        sales: fileURLToPath(
          new URL("./b2b-sales-assistant/index.html", import.meta.url)
        ),
        technical: fileURLToPath(
          new URL("./technical-knowledge-assistant/index.html", import.meta.url)
        ),
        thanks: fileURLToPath(new URL("./thanks/index.html", import.meta.url)),
      },
    },
  },
});
