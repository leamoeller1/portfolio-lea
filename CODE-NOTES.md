# notes on package.json

package.json and package-lock.json are json so they can't have comments (npm breaks). so notes are here instead. tsconfig.json is fine with comments so that one's explained inside the file.

## package.json

- `name` - project name, only matters for npm
- `private: true` - stops it getting published to npm by accident
- `version` - not really used
- `type: "module"` - use `import` instead of the old `require`

### scripts

run these in the terminal with `npm run <name>`

- `dev` - runs the site locally at http://localhost:5173/portfolio-lea/, updates when I save
- `build` - makes the real site in `dist`. 3 steps:
  1. `tsc -b` checks the code for errors, stops if there are any
  2. `vite build` builds the site into `dist`
  3. copies index.html to 404.html so refreshing on a page like /projects/3 still works on GitHub Pages
  
  GitHub runs this every time I push
- `preview` - shows the built site at http://localhost:4173/portfolio-lea/ (run build first)
- `lint` - checks the code for mistakes, rules are in eslint.config.js

### dependencies

the packages the site actually uses

- `react` - builds the site out of components
- `react-dom` - puts the components on the page
- `react-icons` - the email + linkedin icons in the footer
- `react-router-dom` - the different pages (/about, /projects etc)

### devDependencies

only needed while working on it, visitors never get these

- `vite` - runs and builds the site
- `@vitejs/plugin-react` - lets vite read react code
- `typescript` - checks the code for mistakes
- `@types/react`, `@types/react-dom`, `@types/node` - type info so typescript understands react and node
- `eslint`, `@eslint/js`, `typescript-eslint` - the lint checks
- `eslint-plugin-react-hooks` - checks I use useState/useEffect right
- `eslint-plugin-react-refresh` - keeps the live updating in dev working
- `globals` - tells eslint about browser stuff like `window` and `document`

### version numbers

- `^19.2.8` - 19.2.8 or any newer 19.x, no jump to 20
- `~6.0.2` - only 6.0.x bug fixes. used for typescript since even small updates can add new errors

## package-lock.json

made by npm, don't edit it. it saves the exact version of every package so my laptop and GitHub install the same stuff. commit it along with package.json.

## other stuff

- `node_modules/` - where npm install puts packages. not on GitHub. if something's weird delete it and run `npm install`
- `dist/` - the built site. not on GitHub either, GitHub builds its own
- `src/assets/` - images, videos, pdfs. `site` = main pages, `projects/<name>` = one project
