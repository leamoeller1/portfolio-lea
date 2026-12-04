# Lea Moeller — Portfolio

Personal portfolio for the MSc in Interaction and Experience Design (CS6041 Interactive Media Project/Workshop 1, University of Limerick).

**Live site:** https://leamoeller1.github.io/portfolio-lea/

## Built with

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 8](https://vite.dev/) for the dev server and production build
- [React Router 7](https://reactrouter.com/) for page routing
- [react-icons](https://react-icons.github.io/react-icons/) for the footer icons
- GitHub Actions + GitHub Pages for deployment

## Run it locally

Requires Node.js 22 or later.

```bash
npm install
npm run dev        # http://localhost:5173/portfolio-lea/
npm run build      # type-checks, builds to dist/, copies index.html to 404.html
npm run preview    # serves the built site at http://localhost:4173/portfolio-lea/
npm run lint       # checks the code for common mistakes
```

## Project structure

```
index.html                    Page shell; loads fonts and src/main.tsx
vite.config.ts                Build settings (base path /portfolio-lea/ for GitHub Pages)
eslint.config.js              Code checks (npm run lint)
.github/workflows/deploy.yml  Builds and deploys to GitHub Pages on every push to main

src/
  main.tsx                    Entry point: mounts <App> inside a BrowserRouter
  App.tsx                     Layout (navbar, page, footer) and the list of routes

  pages/                      One component per URL
    Home.tsx                  /                hero banner, welcome, featured project banners
    About.tsx                 /about
    Projects.tsx              /projects        list of all projects
    ProjectDetail.tsx         /projects/:id    one project, built from its data file
    Contact.tsx               /contact
    NotFound.tsx              any other URL

  components/
    layout/                   Parts shown on every page
      Navbar.tsx              Top navigation; highlights the current page
      Footer.tsx              Copyright and contact icons
      ScrollToTop.tsx         Resets scroll position on page change
    project/                  Content blocks used by ProjectDetail
      ProjectGallery.tsx      Photo grid at the top of a project
      PhotoBlog.tsx           Blog entry with one section per photo (Photography Series)
      ProjectParts.tsx        Numbered parts (Design Explorations: group work, then DORA)
      VideoBlog.tsx           Blog about making a video, with behind-the-scenes photos (Easypix)
    ui/                       Small reusable pieces
      Lightbox.tsx            Full-size image viewer
      ZoomablePhoto.tsx       Clickable thumbnail that opens the Lightbox
      StatusTag.tsx           "Work in progress" pill

  data/
    site.ts                   Name, email and LinkedIn (used by Footer and Contact)
    projects/                 One file per project with all its text, images and documents
      index.ts                The ordered list of projects, plus findProject(id)

  types/project.ts            TypeScript types describing what a project can contain
  utils/formatText.tsx        Turns *asterisks* in blog text into italics

  styles/                     All CSS, one file per area, imported in order by styles/index.css
    global.css                Colour variables, reset, body font
    base.css                  Background, containers, headings, buttons, links
    navbar.css, footer.css, home.css, pages.css, about.css,
    projects.css, project-detail.css, contact.css, lightbox.css
    animations.css            Page fade-in and reduced-motion support
    responsive.css            Tablet and phone layouts (last, so it overrides the rest)

  assets/
    site/                     Images used on the main pages (background, banners, photos)
    projects/<project>/       Everything for one project: banner, images, video, PDFs
```

### How a project page is built

`ProjectDetail.tsx` reads the project id from the URL, finds that project in `src/data/projects/`, and shows its title, any video or photo gallery, and the "About the project" description. It then adds whichever content blocks the project has (`parts`, `photoBlog`, `videoBlog`), each rendered by its own component in `components/project/`.

### Adding or editing a project

Edit (or copy) a file in `src/data/projects/`, then list it in `src/data/projects/index.ts`. The `Project` type in `src/types/project.ts` describes every field. Your editor will flag anything missing or misspelled.

## Deployment

1. Pushing to `main` triggers `.github/workflows/deploy.yml`.
2. The workflow installs dependencies, runs `npm run build`, and uploads `dist/` as a Pages artifact.
3. `actions/deploy-pages` publishes it to https://leamoeller1.github.io/portfolio-lea/.

Two settings make GitHub Pages work with a single-page React app:

- `base: "/portfolio-lea/"` in `vite.config.ts`, because the site is served from a sub-path, not the domain root.
- `404.html` is a copy of `index.html` (done in the build script), so refreshing a deep link such as `/portfolio-lea/projects/3` still loads the app instead of GitHub's 404 page.

In the repository settings, **Pages → Source** must be set to **GitHub Actions**.

## Notes for future me

Every code file has comments in it explaining what each part does and why. `package.json` can't have comments (JSON doesn't allow them), so it's explained in [CODE-NOTES.md](CODE-NOTES.md) instead.

## Accessibility notes

- All images have alt text; the gallery thumbnails are real buttons with labels.
- The lightbox closes with Esc, the close button, or a click on the backdrop; arrow keys move between images.
- Animations are switched off for visitors who set "reduce motion" in their operating system.

© 2026 Lea Moeller
