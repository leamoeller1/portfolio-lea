/**
 * The numbered parts of a project (for example Part 1 group work, then Part 2 my own work),
 * each one with a label, a heading, text and maybe some photos.
 * The content comes from the "parts" list in the project's data file.
 */
import type { ProjectPart } from "../../types/project";
import { withItalics } from "../../utils/formatText";
import StatusTag from "../ui/StatusTag";

function ProjectParts({ parts }: { parts: ProjectPart[] }) {
  return (
    <>
      {/* one article block per part */}
      {parts.map((part) => (
        <article className="project-blog project-part" key={part.heading}>
          {/* the small label, like "Part 1 · Group work" */}
          <p className="eyebrow">{part.label}</p>
          <h2 className="project-blog-title">
            {part.heading}
            {/* if this part has a status (like "Work in progress") show the little pill next to the heading.
                && means "only if the left side exists" */}
            {part.status && <StatusTag label={part.status} />}
          </h2>

          {/* the text paragraphs */}
          {part.paragraphs.map((paragraph, index) => (
            <p key={index}>{withItalics(paragraph)}</p>
          ))}

          {/* the photos, if this part has any. these ones aren't clickable, just normal images */}
          {part.photos?.map((photo) => (
            <figure className="photo-blog-figure" key={photo.src}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}

          {/* the dashed "coming soon" box for stuff I haven't added yet */}
          {part.placeholder && (
            <div className="project-part-placeholder">{part.placeholder}</div>
          )}
        </article>
      ))}
    </>
  );
}

export default ProjectParts;
