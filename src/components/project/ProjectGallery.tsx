/** Grid of photos at the top of a project page. Each photo opens full size in the lightbox. */
import { useState } from "react";
import type { Photo } from "../../types/project";
import Lightbox from "../ui/Lightbox";
import ZoomablePhoto from "../ui/ZoomablePhoto";

function ProjectGallery({ photos }: { photos: Photo[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <div className="project-photo-gallery">
        {photos.map((photo, index) => (
          <figure
            className={`project-photo-item${photo.wide ? " project-photo-item-wide" : ""}`}
            key={photo.src}
          >
            <ZoomablePhoto photo={photo} onOpen={() => setOpenIndex(index)} />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>

      <Lightbox
        photos={photos}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
      />
    </>
  );
}

export default ProjectGallery;
