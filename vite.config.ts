// This is the settings file for Vite.
// Vite is the tool that runs my site on my laptop while I work on it (npm run dev)
// and packs everything into the finished website files in the dist folder (npm run build).

import { defineConfig } from "vite";
// this plugin teaches Vite how to read React code (the .tsx files)
import react from "@vitejs/plugin-react";

export default defineConfig({
  // GitHub Pages puts my site at https://leamoeller1.github.io/portfolio-lea/
  // so it doesn't live at the very top of the domain, it lives in a sub folder.
  // "base" tells Vite to put /portfolio-lea/ in front of every image, video, css and js link,
  // otherwise the browser would look in the wrong place and everything would be broken.
  // that's also why on my laptop I open http://localhost:5173/portfolio-lea/ (npm run dev)
  // or http://localhost:4173/portfolio-lea/ (npm run preview)
  base: "/portfolio-lea/",

  // switch on the React plugin from above
  plugins: [react()],

  // when Vite starts, it scans my code for packages to pre-bundle so dev mode is fast.
  // this tells it to start looking from index.html (the front door of the site)
  optimizeDeps: {
    entries: ["index.html"],
  },
});
