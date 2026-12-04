/**
 * THE WRITTEN BLOG ABOUT MAKING A VIDEO (USED FOR THE EASYPIX AD),
 * FOLLOWED BY BEHIND THE SCENES PHOTOS YOU CAN CLICK TO SEE BIG.
 * THE WORDS AND PHOTOS LIVE IN THE PROJECT'S DATA FILE (DATA/PROJECTS/EASYPIX.TS).
 */
import { useState } from "react";
// "AS VIDEOBLOGDATA" RENAMES THE TYPE WHEN I IMPORT IT,
// BECAUSE THIS COMPONENT IS ALREADY CALLED VIDEOBLOG AND THE NAMES WOULD CLASH
import type { VideoBlog as VideoBlogData } from "../../types/project";
import { withItalics } from "../../utils/formatText";
import Lightbox from "../ui/Lightbox";
import ZoomablePhoto from "../ui/ZoomablePhoto";

function VideoBlog({ blog }: { blog: VideoBlogData }) {
  // WHICH BEHIND THE SCENES PHOTO IS OPEN (NULL = LIGHTBOX CLOSED)
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  // GRAB THE PHOTOS AND THE TEXT FROM THE BEHIND THE SCENES BIT.
  // "PARAGRAPHS: PHOTOPARAGRAPHS" JUST GIVES THE TEXT A CLEARER NAME HERE
  const { photos, paragraphs: photoParagraphs } = blog.behindTheScenes;

  return (
    <article className="project-blog">
      {/* LABEL, TITLE AND AUTHOR LINE AT THE TOP */}
      <p className="eyebrow">BLOG</p>
      <h2 className="project-blog-title">{withItalics(blog.title)}</h2>
      <p className="project-blog-author">By {blog.author}</p>

      {/* THE MAIN BLOG TEXT */}
      {blog.paragraphs.map((paragraph, index) => (
        <p key={index}>{withItalics(paragraph)}</p>
      ))}

      <h3 className="project-blog-subtitle">Behind the scenes</h3>

      {/* THE ROW OF BEHIND THE SCENES PHOTOS.
          SHOWZOOMLABEL={FALSE} HIDES THE "VIEW FULL SIZE" TAG ON THESE SMALLER ONES */}
      <div className="project-blog-photos">
        {photos.map((photo, index) => (
          <figure key={photo.src}>
            <ZoomablePhoto photo={photo} onOpen={() => setOpenIndex(index)} showZoomLabel={false} />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>

      {/* THE TEXT THAT GOES UNDER THE PHOTOS */}
      {photoParagraphs.map((paragraph, index) => (
        <p key={index}>{withItalics(paragraph)}</p>
      ))}

      {/* THE BIG IMAGE VIEWER, HIDDEN UNTIL A PHOTO IS CLICKED */}
      <Lightbox
        photos={photos}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
      />
    </article>
  );
}

export default VideoBlog;
