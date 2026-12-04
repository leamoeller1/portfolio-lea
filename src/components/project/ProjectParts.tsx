/**
 * THE NUMBERED PARTS OF A PROJECT (FOR EXAMPLE PART 1 GROUP WORK, THEN PART 2 MY OWN WORK),
 * EACH ONE WITH A LABEL, A HEADING, TEXT AND MAYBE SOME PHOTOS.
 * THE CONTENT COMES FROM THE "PARTS" LIST IN THE PROJECT'S DATA FILE.
 */
import type { ProjectPart } from "../../types/project";
import { withItalics } from "../../utils/formatText";
import StatusTag from "../ui/StatusTag";

function ProjectParts({ parts }: { parts: ProjectPart[] }) {
  return (
    <>
      {/* ONE ARTICLE BLOCK PER PART */}
      {parts.map((part) => (
        <article className="project-blog project-part" key={part.heading}>
          {/* THE SMALL LABEL, LIKE "PART 1 · GROUP WORK" */}
          <p className="eyebrow">{part.label}</p>
          <h2 className="project-blog-title">
            {part.heading}
            {/* IF THIS PART HAS A STATUS (LIKE "WORK IN PROGRESS") SHOW THE LITTLE PILL NEXT TO THE HEADING.
                && MEANS "ONLY IF THE LEFT SIDE EXISTS" */}
            {part.status && <StatusTag label={part.status} />}
          </h2>

          {/* THE TEXT PARAGRAPHS */}
          {part.paragraphs.map((paragraph, index) => (
            <p key={index}>{withItalics(paragraph)}</p>
          ))}

          {/* THE PHOTOS, IF THIS PART HAS ANY. THESE ONES AREN'T CLICKABLE, JUST NORMAL IMAGES */}
          {part.photos?.map((photo) => (
            <figure className="photo-blog-figure" key={photo.src}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}

          {/* THE DASHED "COMING SOON" BOX FOR STUFF I HAVEN'T ADDED YET */}
          {part.placeholder && (
            <div className="project-part-placeholder">{part.placeholder}</div>
          )}
        </article>
      ))}
    </>
  );
}

export default ProjectParts;
