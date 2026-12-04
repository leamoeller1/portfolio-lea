/** Written blog about making a video, followed by behind-the-scenes photos that open full size. */
import { useState } from "react";
import type { VideoBlog as VideoBlogData } from "../../types/project";
import { withItalics } from "../../utils/formatText";
import Lightbox from "../ui/Lightbox";
import ZoomablePhoto from "../ui/ZoomablePhoto";

function VideoBlog({ blog }: { blog: VideoBlogData }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { photos, paragraphs: photoParagraphs } = blog.behindTheScenes;

  return (
    <article className="project-blog">
      <p className="eyebrow">BLOG</p>
      <h2 className="project-blog-title">{withItalics(blog.title)}</h2>
      <p className="project-blog-author">By {blog.author}</p>

      {blog.paragraphs.map((paragraph, index) => (
        <p key={index}>{withItalics(paragraph)}</p>
      ))}

      <h3 className="project-blog-subtitle">Behind the scenes</h3>

      <div className="project-blog-photos">
        {photos.map((photo, index) => (
          <figure key={photo.src}>
            <ZoomablePhoto photo={photo} onOpen={() => setOpenIndex(index)} showZoomLabel={false} />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>

      {photoParagraphs.map((paragraph, index) => (
        <p key={index}>{withItalics(paragraph)}</p>
      ))}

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
