/**
 * A photo thumbnail that is a real <button>, so it works with keyboard and screen readers.
 * Clicking it calls onOpen (which opens the Lightbox).
 */
import type { Photo } from "../../types/project";

type ZoomablePhotoProps = {
  photo: Photo;
  onOpen: () => void;
  /** Shows a "View full size" tag on hover */
  showZoomLabel?: boolean;
};

function ZoomablePhoto({ photo, onOpen, showZoomLabel = true }: ZoomablePhotoProps) {
  return (
    <button
      type="button"
      className="project-photo-button"
      onClick={onOpen}
      aria-label={`Open full-size image: ${photo.caption}`}
    >
      <img src={photo.src} alt={photo.alt} loading="lazy" />
      {showZoomLabel && (
        <span className="project-photo-zoom" aria-hidden="true">View full size ↗</span>
      )}
    </button>
  );
}

export default ZoomablePhoto;
