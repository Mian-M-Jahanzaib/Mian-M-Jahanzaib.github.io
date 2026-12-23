import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    // scripts/prerender.js uses this to find the scripts each page needs
    manifest: true,
    rollupOptions: {
      output: {
        // Updated to the strict function format required by newer Vite versions
        manualChunks(id) {
          if (
            id.includes("node_modules/react") ||
            id.includes("node_modules/react-dom")
          ) {
            return "vendor";
          }
          if (id.includes("node_modules/framer-motion")) {
            return "framer";
          }
        },
      },
    },
  },
});
