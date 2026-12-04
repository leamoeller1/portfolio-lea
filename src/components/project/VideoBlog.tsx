/**
 * The written blog about making a video (used for the EasyPix ad),
 * followed by behind the scenes photos you can click to see big.
 * The words and photos live in the project's data file (data/projects/easypix.ts).
 */
import { useState } from "react";
// "as VideoBlogData" renames the type when I import it,
// because this component is already called VideoBlog and the names would clash
import type { VideoBlog as VideoBlogData } from "../../types/project";
import { withItalics } from "../../utils/formatText";
import Lightbox from "../ui/Lightbox";
import ZoomablePhoto from "../ui/ZoomablePhoto";

function VideoBlog({ blog }: { blog: VideoBlogData }) {
  // which behind the scenes photo is open (null = lightbox closed)
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  // grab the photos and the text from the behind the scenes bit.
  // "paragraphs: photoParagraphs" just gives the text a clearer name here
  const { photos, paragraphs: photoParagraphs } = blog.behindTheScenes;

  return (
    <article className="project-blog">
      {/* label, title and author line at the top */}
      <p className="eyebrow">BLOG</p>
      <h2 className="project-blog-title">{withItalics(blog.title)}</h2>
      <p className="project-blog-author">By {blog.author}</p>

      {/* the main blog text */}
      {blog.paragraphs.map((paragraph, index) => (
        <p key={index}>{withItalics(paragraph)}</p>
      ))}

      <h3 className="project-blog-subtitle">Behind the scenes</h3>

      {/* the row of behind the scenes photos.
          showZoomLabel={false} hides the "View full size" tag on these smaller ones */}
      <div className="project-blog-photos">
        {photos.map((photo, index) => (
          <figure key={photo.src}>
            <ZoomablePhoto photo={photo} onOpen={() => setOpenIndex(index)} showZoomLabel={false} />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>

      {/* the text that goes under the photos */}
      {photoParagraphs.map((paragraph, index) => (
        <p key={index}>{withItalics(paragraph)}</p>
      ))}

      {/* the big image viewer, hidden until a photo is clicked */}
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
