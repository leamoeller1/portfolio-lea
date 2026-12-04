import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves this site from https://leamoeller1.github.io/portfolio-lea/
// so every asset URL needs that sub-path. Locally, open http://localhost:5173/portfolio-lea/
// (npm run dev) or http://localhost:4173/portfolio-lea/ (npm run preview).
export default defineConfig({
  base: "/portfolio-lea/",
  plugins: [react()],
  optimizeDeps: {
    entries: ["index.html"],
  },
});
