// ESLint is like a spell checker for code. It reads everything and points out
// common mistakes and bad habits. I run it with: npm run lint

// these are the rule packs I'm using
import js from "@eslint/js"; // basic JavaScript rules
import globals from "globals"; // a list of built in browser names (window, document...)
import reactHooks from "eslint-plugin-react-hooks"; // rules for React hooks (useState, useEffect...)
import reactRefresh from "eslint-plugin-react-refresh"; // keeps live reloading in dev mode working
import tseslint from "typescript-eslint"; // rules for TypeScript
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  // skip the dist folder, that's the built site, not code I write
  globalIgnores(["dist"]),
  {
    // check all my .ts and .tsx files
    files: ["**/*.{ts,tsx}"],
    // use the recommended rules from each pack above
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      // understand modern JavaScript
      ecmaVersion: 2022,
      // the code runs in a browser, so things like window and document are fine to use
      globals: globals.browser,
    },
  },
]);
