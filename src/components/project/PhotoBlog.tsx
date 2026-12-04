/**
 * Blog entry with one section per photo: heading, thumbnail (opens full size), then text.
 * Used for the Photography Series, which the brief asks to be "a formatted blog entry".
 */
import { useState } from "react";
import type { Project } from "../../types/project";
import { withItalics } from "../../utils/formatText";
import Lightbox from "../ui/Lightbox";
import ZoomablePhoto from "../ui/ZoomablePhoto";

type PhotoBlogProps = {
  blog: NonNullable<Project["photoBlog"]>;
};

function PhotoBlog({ blog }: PhotoBlogProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const photos = blog.entries.map((entry) => entry.photo);

  return (
    <article className="project-blog photo-blog">
      <p className="eyebrow">BLOG</p>

      {blog.entries.map((entry, index) => (
        <section className="photo-blog-entry" key={entry.heading}>
          <h2 className="project-blog-subtitle">{entry.heading}</h2>

          <figure className="photo-blog-figure">
            <ZoomablePhoto photo={entry.photo} onOpen={() => setOpenIndex(index)} />
            <figcaption>{entry.photo.caption} · click to view full size</figcaption>
          </figure>

          {entry.paragraphs.map((paragraph, paragraphIndex) => (
            <p key={paragraphIndex}>{withItalics(paragraph)}</p>
          ))}
        </section>
      ))}

      {blog.outro?.map((paragraph, index) => (
        <p className="photo-blog-outro" key={index}>{withItalics(paragraph)}</p>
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

export default PhotoBlog;
