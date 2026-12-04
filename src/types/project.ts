/**
 * Data types for the portfolio's projects.
 * Every project lives in its own file in src/data/projects/ and follows the Project type below.
 */

/** One image. `src` is shown on the page; clicking opens `full` (if given) in the lightbox. */
export type Photo = {
  src: string;
  full?: string;
  alt: string;
  caption: string;
  /** Spans the full width of the gallery grid */
  wide?: boolean;
};

/** A downloadable document (PDF) shown as a button under the project description. */
export type ProjectDocument = {
  title: string;
  href: string;
};

/** One section of a photo blog: a heading, one photo, then text about it. */
export type PhotoBlogEntry = {
  heading: string;
  photo: Photo;
  paragraphs: string[];
};

/** A numbered part of a project, e.g. "Part 1 · Group work". */
export type ProjectPart = {
  label: string;
  heading: string;
  status?: string;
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
    paragraphs: string[];
  };
};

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
  technologies: string[];
  documents?: ProjectDocument[];

  // Optional content blocks. A project uses whichever ones it needs.
  /** Video shown at the top of the page */
  video?: string;
  /** Grid of photos at the top of the page */
  gallery?: Photo[];
  /** Blog entry with one section per photo, below the description */
  photoBlog?: {
    entries: PhotoBlogEntry[];
    outro?: string[];
  };
  /** Numbered parts below the description */
  parts?: ProjectPart[];
  /** Video blog below the description */
  videoBlog?: VideoBlog;
};
