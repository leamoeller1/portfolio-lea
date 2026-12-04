/**
 * The grid of photos at the top of a project page.
 * Each photo opens big in the lightbox when you click it.
 */
import { useState } from "react";
import type { Photo } from "../../types/project";
import Lightbox from "../ui/Lightbox";
import ZoomablePhoto from "../ui/ZoomablePhoto";

function ProjectGallery({ photos }: { photos: Photo[] }) {
  // which photo is open in the lightbox (null = closed)
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    // <> </> is an invisible wrapper, React needs one parent around everything it returns
    <>
      <div className="project-photo-gallery">
        {/* draw every photo in the list */}
        {photos.map((photo, index) => (
          <figure
            // photos marked wide: true in the data get an extra class
            // that makes them stretch across the whole grid (see project-detail.css)
            className={`project-photo-item${photo.wide ? " project-photo-item-wide" : ""}`}
            key={photo.src}
          >
            <ZoomablePhoto photo={photo} onOpen={() => setOpenIndex(index)} />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>

      {/* the big image viewer, hidden until a photo is clicked */}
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
