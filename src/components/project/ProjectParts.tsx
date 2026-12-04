/** Numbered parts of a project (e.g. group work, then individual work), each with text and photos. */
import type { ProjectPart } from "../../types/project";
import { withItalics } from "../../utils/formatText";
import StatusTag from "../ui/StatusTag";

function ProjectParts({ parts }: { parts: ProjectPart[] }) {
  return (
    <>
      {parts.map((part) => (
        <article className="project-blog project-part" key={part.heading}>
          <p className="eyebrow">{part.label}</p>
          <h2 className="project-blog-title">
            {part.heading}
            {part.status && <StatusTag label={part.status} />}
          </h2>

          {part.paragraphs.map((paragraph, index) => (
            <p key={index}>{withItalics(paragraph)}</p>
          ))}

          {part.photos?.map((photo) => (
            <figure className="photo-blog-figure" key={photo.src}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}

          {part.placeholder && (
            <div className="project-part-placeholder">{part.placeholder}</div>
          )}
        </article>
      ))}
    </>
  );
}

export default ProjectParts;
