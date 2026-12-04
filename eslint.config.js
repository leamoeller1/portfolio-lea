// ESLINT CHECKS MY CODE FOR COMMON MISTAKES. RUN IT WITH: NPM RUN LINT

// THESE ARE THE RULE PACKS IM USING
import js from "@eslint/js"; // BASIC JAVASCRIPT RULES
import globals from "globals"; // A LIST OF BUILT IN BROWSER NAMES (WINDOW, DOCUMENT, ETC)
import reactHooks from "eslint-plugin-react-hooks"; // RULES FOR REACT HOOKS (USESTATE, USEEFFECT, ETC)
import reactRefresh from "eslint-plugin-react-refresh"; // KEEPS LIVE RELOADING IN DEV MODE WORKING
import tseslint from "typescript-eslint"; // RULES FOR TYPESCRIPT
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  // SKIP THE DIST FOLDER, THATS THE BUILT SITE, NOT CODE I WRITE
  globalIgnores(["dist"]),
  {
    // CHECK ALL MY .TS AND .TSX FILES
    files: ["**/*.{ts,tsx}"],
    // USE THE RECOMMENDED RULES FROM EACH PACK ABOVE
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      // UNDERSTAND MODERN JAVASCRIPT
      ecmaVersion: 2022,
      // THE CODE RUNS IN A BROWSER, SO THINGS LIKE WINDOW AND DOCUMENT ARE FINE TO USE
      globals: globals.browser,
    },
  },
]);
