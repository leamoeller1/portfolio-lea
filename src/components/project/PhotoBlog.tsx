/**
 * The blog layout with one section per photo: a heading, the photo (click to see it big), then my text.
 * I use it for the Photography Series, because the brief asks for it to be "a formatted blog entry".
 * All the actual words and photos live in data/projects/photography.ts, this file only lays them out.
 */
// useState lets a component remember something, here: which photo is open
import { useState } from "react";
import type { Project } from "../../types/project";
// my little helper that turns *text like this* into italics
import { withItalics } from "../../utils/formatText";
import Lightbox from "../ui/Lightbox";
import ZoomablePhoto from "../ui/ZoomablePhoto";

type PhotoBlogProps = {
  // "the photoBlog bit of a Project, and it can't be empty"
  // (the project page only shows this component if the project actually has a photo blog)
  blog: NonNullable<Project["photoBlog"]>;
};

function PhotoBlog({ blog }: PhotoBlogProps) {
  // which photo is open in the lightbox right now. null = none, so the lightbox is closed
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  // pull just the photos out of all the blog entries, so the lightbox can flick through them in order
  const photos = blog.entries.map((entry) => entry.photo);

  return (
    <article className="project-blog photo-blog">
      {/* the small label above the blog */}
      <p className="eyebrow">BLOG</p>

      {/* .map goes through every entry in the list and draws a section for each one.
          React needs a unique "key" for each item in a list so it can keep track of them,
          the heading works because every heading is different */}
      {blog.entries.map((entry, index) => (
        <section className="photo-blog-entry" key={entry.heading}>
          <h2 className="project-blog-subtitle">{entry.heading}</h2>

          <figure className="photo-blog-figure">
            {/* clicking the photo saves its number, which opens the lightbox on that photo */}
            <ZoomablePhoto photo={entry.photo} onOpen={() => setOpenIndex(index)} />
            <figcaption>{entry.photo.caption} · click to view full size</figcaption>
          </figure>

          {/* each paragraph of text for this photo */}
          {entry.paragraphs.map((paragraph, paragraphIndex) => (
            <p key={paragraphIndex}>{withItalics(paragraph)}</p>
          ))}
        </section>
      ))}

      {/* the closing paragraphs at the end. the ?. means "only if there is an outro" */}
      {blog.outro?.map((paragraph, index) => (
        <p className="photo-blog-outro" key={index}>{withItalics(paragraph)}</p>
      ))}

      {/* the big image viewer. it's always here but stays hidden until openIndex is a number.
          closing sets it back to null, and the arrows just change the number */}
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
