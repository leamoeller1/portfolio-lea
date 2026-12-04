/**
 * The "shapes" (types) of my project data.
 * Think of these like templates or forms: they list which info a project has to have
 * and which bits are optional. Every project lives in its own file in src/data/projects/
 * and has to follow the Project template at the bottom. If I forget something
 * or spell a field wrong, TypeScript tells me straight away.
 *
 * Quick key: a ? after a name means it's optional.
 * string = text, boolean = true or false, string[] = a list of texts.
 */

/** One image. `src` is shown on the page; clicking opens `full` (if given) in the lightbox. */
export type Photo = {
  src: string; // the image file shown on the page
  full?: string; // optional bigger version for the lightbox
  alt: string; // a description of the image for screen readers (and if the image fails to load)
  caption: string; // the little text under the image
  /** Spans the full width of the gallery grid */
  wide?: boolean;
};

/** A downloadable document (PDF) shown as a button under the project description. */
export type ProjectDocument = {
  title: string; // the text on the button
  href: string; // the link to the PDF file
};

/** One section of a photo blog: a heading, one photo, then text about it. */
export type PhotoBlogEntry = {
  heading: string;
  photo: Photo;
  paragraphs: string[]; // each item in the list becomes its own paragraph
};

/** A numbered part of a project, e.g. "Part 1 · Group work". */
export type ProjectPart = {
  label: string; // the small text above the heading
  heading: string;
  status?: string; // optional pill like "Work in progress"
  paragraphs: string[];
  photos?: Photo[];
  /** Shows a dashed "coming soon" box with this text, for content not added yet */
  placeholder?: string;
};

/** A written blog about making a video, with behind-the-scenes photos. */
export type VideoBlog = {
  title: string;
  author: string;
  paragraphs: string[];
  behindTheScenes: {
    photos: Photo[];
    paragraphs: string[]; // the text that goes under the photos
  };
};

/** Everything one project can have. */
export type Project = {
  /** Used in the URL: /projects/:id */
  id: string;
  /** Display number, e.g. "01" */
  number: string;
  title: string;
  /** Shown as a tag next to the title, e.g. "Work in progress" */
  status?: string;
  /** Wide 2:1 banner shown in the home page's Featured Work section */
  banner: string;
  /** One line shown on the Projects list */
  shortDescription: string;
  /** "About the project" paragraph on the project page */
  description: string;
  technologies: string[]; // the tools I used, shown as little tags
  documents?: ProjectDocument[];

  // Optional content blocks. A project uses whichever ones it needs,
  // and the project page (pages/ProjectDetail.tsx) only shows the ones that are filled in.
  /** Video shown at the top of the page */
  video?: string;
  /** Grid of photos at the top of the page */
  gallery?: Photo[];
  /** Blog entry with one section per photo, below the description */
  photoBlog?: {
    entries: PhotoBlogEntry[];
    outro?: string[]; // optional closing paragraphs at the very end
  };
  /** Numbered parts below the description */
  parts?: ProjectPart[];
  /** Video blog below the description */
  videoBlog?: VideoBlog;
};
