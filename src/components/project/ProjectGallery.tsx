/**
 * THE GRID OF PHOTOS AT THE TOP OF A PROJECT PAGE.
 * EACH PHOTO OPENS BIG IN THE LIGHTBOX WHEN YOU CLICK IT.
 */
import { useState } from "react";
import type { Photo } from "../../types/project";
import Lightbox from "../ui/Lightbox";
import ZoomablePhoto from "../ui/ZoomablePhoto";

function ProjectGallery({ photos }: { photos: Photo[] }) {
  // WHICH PHOTO IS OPEN IN THE LIGHTBOX (NULL = CLOSED)
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    // <> </> IS AN INVISIBLE WRAPPER, REACT NEEDS ONE PARENT AROUND EVERYTHING IT RETURNS
    <>
      <div className="project-photo-gallery">
        {/* DRAW EVERY PHOTO IN THE LIST */}
        {photos.map((photo, index) => (
          <figure
            // PHOTOS MARKED WIDE: TRUE IN THE DATA GET AN EXTRA CLASS
            // THAT MAKES THEM STRETCH ACROSS THE WHOLE GRID (SEE PROJECT-DETAIL.CSS)
            className={`project-photo-item${photo.wide ? " project-photo-item-wide" : ""}`}
            key={photo.src}
          >
            <ZoomablePhoto photo={photo} onOpen={() => setOpenIndex(index)} />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>

      {/* THE BIG IMAGE VIEWER, HIDDEN UNTIL A PHOTO IS CLICKED */}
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
