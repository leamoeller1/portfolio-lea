/**
 * TYPES FOR MY PROJECT DATA. THEY LIST WHAT INFO A PROJECT NEEDS AND WHAT'S OPTIONAL.
 * EVERY PROJECT FILE IN SRC/DATA/PROJECTS/ HAS TO MATCH THE PROJECT TYPE AT THE BOTTOM,
 * IF I FORGET SOMETHING OR MISSPELL A FIELD TYPESCRIPT TELLS ME
 *
 * QUICK KEY: A ? AFTER A NAME MEANS IT'S OPTIONAL.
 * STRING = TEXT, BOOLEAN = TRUE OR FALSE, STRING[] = A LIST OF TEXTS.
 */

/** ONE IMAGE. `SRC` IS SHOWN ON THE PAGE; CLICKING OPENS `FULL` (IF GIVEN) IN THE LIGHTBOX. */
export type Photo = {
  src: string; // THE IMAGE FILE SHOWN ON THE PAGE
  full?: string; // OPTIONAL BIGGER VERSION FOR THE LIGHTBOX
  alt: string; // A DESCRIPTION OF THE IMAGE FOR SCREEN READERS (AND IF THE IMAGE FAILS TO LOAD)
  caption: string; // THE LITTLE TEXT UNDER THE IMAGE
  /** SPANS THE FULL WIDTH OF THE GALLERY GRID */
  wide?: boolean;
};

/** A DOWNLOADABLE DOCUMENT (PDF) SHOWN AS A BUTTON UNDER THE PROJECT DESCRIPTION. */
export type ProjectDocument = {
  title: string; // THE TEXT ON THE BUTTON
  href: string; // THE LINK TO THE PDF FILE
};

/** ONE SECTION OF A PHOTO BLOG: A HEADING, ONE PHOTO, THEN TEXT ABOUT IT. */
export type PhotoBlogEntry = {
  heading: string;
  photo: Photo;
  paragraphs: string[]; // EACH ITEM IN THE LIST BECOMES ITS OWN PARAGRAPH
};

/** A NUMBERED PART OF A PROJECT, E.G. "PART 1 · GROUP WORK". */
export type ProjectPart = {
  label: string; // THE SMALL TEXT ABOVE THE HEADING
  heading: string;
  status?: string; // OPTIONAL PILL LIKE "WORK IN PROGRESS"
  paragraphs: string[];
  photos?: Photo[];
  /** SHOWS A DASHED "COMING SOON" BOX WITH THIS TEXT, FOR CONTENT NOT ADDED YET */
  placeholder?: string;
};

/** A WRITTEN BLOG ABOUT MAKING A VIDEO, WITH BEHIND-THE-SCENES PHOTOS. */
export type VideoBlog = {
  title: string;
  author: string;
  paragraphs: string[];
  behindTheScenes: {
    photos: Photo[];
    paragraphs: string[]; // THE TEXT THAT GOES UNDER THE PHOTOS
  };
};

/** EVERYTHING ONE PROJECT CAN HAVE. */
export type Project = {
  /** USED IN THE URL: /PROJECTS/:ID */
  id: string;
  /** DISPLAY NUMBER, E.G. "01" */
  number: string;
  title: string;
  /** SHOWN AS A TAG NEXT TO THE TITLE, E.G. "WORK IN PROGRESS" */
  status?: string;
  /** WIDE 2:1 BANNER SHOWN IN THE HOME PAGE'S FEATURED WORK SECTION */
  banner: string;
  /** ONE LINE SHOWN ON THE PROJECTS LIST */
  shortDescription: string;
  /** "ABOUT THE PROJECT" PARAGRAPH ON THE PROJECT PAGE */
  description: string;
  technologies: string[]; // THE TOOLS I USED, SHOWN AS LITTLE TAGS
  documents?: ProjectDocument[];

  // OPTIONAL CONTENT BLOCKS. A PROJECT USES WHICHEVER ONES IT NEEDS,
  // AND THE PROJECT PAGE (PAGES/PROJECTDETAIL.TSX) ONLY SHOWS THE ONES THAT ARE FILLED IN.
  /** VIDEO SHOWN AT THE TOP OF THE PAGE */
  video?: string;
  /** GRID OF PHOTOS AT THE TOP OF THE PAGE */
  gallery?: Photo[];
  /** BLOG ENTRY WITH ONE SECTION PER PHOTO, BELOW THE DESCRIPTION */
  photoBlog?: {
    entries: PhotoBlogEntry[];
    outro?: string[]; // OPTIONAL CLOSING PARAGRAPHS AT THE VERY END
  };
  /** NUMBERED PARTS BELOW THE DESCRIPTION */
  parts?: ProjectPart[];
  /** VIDEO BLOG BELOW THE DESCRIPTION */
  videoBlog?: VideoBlog;
};
