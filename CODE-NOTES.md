# Notes on package.json (and the other files that can't have comments)

`package.json` and `package-lock.json` are strict JSON, which means they're not allowed to have comments in them at all. If I put one in, npm breaks. So my notes on them live here instead.

(`tsconfig.json` is the exception, TypeScript is fine with comments, so that one is explained right inside the file.)

## package.json, line by line

package.json is like the ID card and shopping list of my project. It says what the project is called, which shortcut commands I can run, and which packages (code other people wrote) it needs.

```json
"name": "portfolio-lea",
```
The name of my project. Only matters inside npm, nobody sees it on the site.

```json
"private": true,
```
Stops me from accidentally publishing my site to npm (the big public package store) as if it was a package for other people.

```json
"version": "0.0.0",
```
A version number. I don't really use it, because it only matters for packages other people download.

```json
"type": "module",
```
Tells Node to use the modern `import ... from ...` way of linking files together, instead of the old `require(...)` way.

### scripts (my shortcut commands)

These are the commands I run in the VS Code terminal with `npm run <name>`.

```json
"dev": "vite",
```
`npm run dev` starts my site on my laptop at http://localhost:5173/portfolio-lea/. When I save a file the page updates by itself. This is the one I use while working.

```json
"build": "tsc -b && vite build && cp dist/index.html dist/404.html",
```
`npm run build` makes the finished website. It does three things in a row (`&&` means "if that worked, do the next one"):
1. `tsc -b` lets TypeScript check all my code for mistakes. If it finds one, it stops right here.
2. `vite build` packs everything into the `dist` folder (that's the real website GitHub puts online).
3. `cp dist/index.html dist/404.html` makes a copy of the front page called 404.html. GitHub Pages shows 404.html when it can't find a page, so if someone refreshes on `/portfolio-lea/projects/3` they still get my site instead of GitHub's error page, and then React shows the right project.

GitHub runs this same command every time I push (see `.github/workflows/deploy.yml`).

```json
"preview": "vite preview",
```
`npm run preview` shows the built version from the `dist` folder at http://localhost:4173/portfolio-lea/. Good for checking that the finished site looks right before I push. (Run `npm run build` first.)

```json
"lint": "eslint ."
```
`npm run lint` runs ESLint over all my code, like a spell check for code. The rules are in `eslint.config.js`.

### dependencies (the packages my site needs to work)

These end up inside the real website that visitors load.

| package | what it does for me |
| --- | --- |
| `react` | the main thing. lets me build the site out of components (little reusable pieces like Navbar, Footer, Lightbox) |
| `react-dom` | puts those React components onto the actual web page in the browser |
| `react-icons` | ready made icons. I use the email and LinkedIn ones in the footer |
| `react-router-dom` | lets my site have different pages (/about, /projects...) without loading a new html file each time |

### devDependencies (the tools I only need while building)

"dev" = development. These help me write and build the site but never get sent to visitors.

| package | what it does for me |
| --- | --- |
| `vite` | runs the site on my laptop and builds the finished version |
| `@vitejs/plugin-react` | teaches Vite how to read React code |
| `typescript` | checks my code for mistakes (TypeScript = JavaScript with types) |
| `@types/react`, `@types/react-dom`, `@types/node` | "type info" files, so TypeScript understands React, React DOM and Node and can warn me properly |
| `eslint` | the code spell checker |
| `@eslint/js` | ESLint's basic JavaScript rules |
| `typescript-eslint` | ESLint rules for TypeScript |
| `eslint-plugin-react-hooks` | rules that check I use React hooks (useState, useEffect...) the right way |
| `eslint-plugin-react-refresh` | makes sure the instant updating in `npm run dev` keeps working |
| `globals` | a list of built in browser names (like `window` and `document`) so ESLint knows they exist |

### What the little symbols in front of the version numbers mean

- `^19.2.8` (the hat) means "version 19.2.8 or any newer 19.x.x". So small updates and bug fixes are ok, but not a big jump to version 20, which might change how things work.
- `~6.0.2` (the squiggle) is even more careful: "6.0.2 or newer 6.0.x only", so just bug fixes. I use it for TypeScript because even its small updates can add new error checks.

## package-lock.json

This one is made by npm automatically, I should never edit it by hand. It writes down the exact version of every single package that got installed (including the packages my packages need, which is hundreds). That way my laptop and GitHub's computer install exactly the same versions and the site builds the same everywhere. When I install or update something, npm updates it by itself, and I just commit it along with package.json.

## Other files without comments

- `node_modules/` is the folder where `npm install` puts all the packages. It's huge and in `.gitignore`, so it never goes to GitHub. If something is weird I can delete it and run `npm install` again.
- `dist/` is the built website from `npm run build`. Also ignored, since GitHub builds its own copy.
- Images, videos and PDFs in `src/assets/` obviously can't have comments either. The `site` folder has the pictures for the main pages, and `projects/<name>/` has everything for one project.

## Where to find what

The `README.md` has a map of every file and folder. Every code file also starts with a comment that says what it's for, so opening any file and reading the top is a good place to start.
