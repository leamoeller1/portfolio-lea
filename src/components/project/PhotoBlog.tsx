/**
 * THE BLOG LAYOUT WITH ONE SECTION PER PHOTO: A HEADING, THE PHOTO (CLICK TO SEE IT BIG), THEN MY TEXT.
 * I USE IT FOR THE PHOTOGRAPHY SERIES, BECAUSE THE BRIEF ASKS FOR IT TO BE "A FORMATTED BLOG ENTRY".
 * ALL THE ACTUAL WORDS AND PHOTOS LIVE IN DATA/PROJECTS/PHOTOGRAPHY.TS, THIS FILE ONLY LAYS THEM OUT.
 */
// USESTATE LETS A COMPONENT REMEMBER SOMETHING, HERE: WHICH PHOTO IS OPEN
import { useState } from "react";
import type { Project } from "../../types/project";
// MY LITTLE HELPER THAT TURNS *TEXT LIKE THIS* INTO ITALICS
import { withItalics } from "../../utils/formatText";
import Lightbox from "../ui/Lightbox";
import ZoomablePhoto from "../ui/ZoomablePhoto";

type PhotoBlogProps = {
  // "THE PHOTOBLOG BIT OF A PROJECT, AND IT CAN'T BE EMPTY"
  // (THE PROJECT PAGE ONLY SHOWS THIS COMPONENT IF THE PROJECT ACTUALLY HAS A PHOTO BLOG)
  blog: NonNullable<Project["photoBlog"]>;
};

function PhotoBlog({ blog }: PhotoBlogProps) {
  // WHICH PHOTO IS OPEN IN THE LIGHTBOX RIGHT NOW. NULL = NONE, SO THE LIGHTBOX IS CLOSED
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  // PULL JUST THE PHOTOS OUT OF ALL THE BLOG ENTRIES, SO THE LIGHTBOX CAN FLICK THROUGH THEM IN ORDER
  const photos = blog.entries.map((entry) => entry.photo);

  return (
    <article className="project-blog photo-blog">
      {/* THE SMALL LABEL ABOVE THE BLOG */}
      <p className="eyebrow">BLOG</p>

      {/* .MAP GOES THROUGH EVERY ENTRY IN THE LIST AND DRAWS A SECTION FOR EACH ONE.
          REACT NEEDS A UNIQUE "KEY" FOR EACH ITEM IN A LIST SO IT CAN KEEP TRACK OF THEM,
          THE HEADING WORKS BECAUSE EVERY HEADING IS DIFFERENT */}
      {blog.entries.map((entry, index) => (
        <section className="photo-blog-entry" key={entry.heading}>
          <h2 className="project-blog-subtitle">{entry.heading}</h2>

          <figure className="photo-blog-figure">
            {/* CLICKING THE PHOTO SAVES ITS NUMBER, WHICH OPENS THE LIGHTBOX ON THAT PHOTO */}
            <ZoomablePhoto photo={entry.photo} onOpen={() => setOpenIndex(index)} />
            <figcaption>{entry.photo.caption} · click to view full size</figcaption>
          </figure>

          {/* EACH PARAGRAPH OF TEXT FOR THIS PHOTO */}
          {entry.paragraphs.map((paragraph, paragraphIndex) => (
            <p key={paragraphIndex}>{withItalics(paragraph)}</p>
          ))}
        </section>
      ))}

      {/* THE CLOSING PARAGRAPHS AT THE END. THE ?. MEANS "ONLY IF THERE IS AN OUTRO" */}
      {blog.outro?.map((paragraph, index) => (
        <p className="photo-blog-outro" key={index}>{withItalics(paragraph)}</p>
      ))}

      {/* THE BIG IMAGE VIEWER. IT'S ALWAYS HERE BUT STAYS HIDDEN UNTIL OPENINDEX IS A NUMBER.
          CLOSING SETS IT BACK TO NULL, AND THE ARROWS JUST CHANGE THE NUMBER */}
      <Lightbox
        photos={photos}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
      />
    </article>
  );
}

export default PhotoBlog;
