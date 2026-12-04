/**
 * A photo thumbnail you can click to see it big.
 * It's a real <button> (not just a clickable picture) so it also works with
 * the keyboard (tab + enter) and with screen readers.
 * Clicking it runs onOpen, which opens the Lightbox (the big image viewer).
 */
// "import type" = I only need the shape of a Photo here, not any real code
import type { Photo } from "../../types/project";

// the settings (props) this component takes
type ZoomablePhotoProps = {
  photo: Photo; // which photo to show
  onOpen: () => void; // what to do when it's clicked
  /** Shows a "View full size" tag on hover */
  showZoomLabel?: boolean; // the ? means it's optional
};

// showZoomLabel = true means: if I don't say anything, show the label
function ZoomablePhoto({ photo, onOpen, showZoomLabel = true }: ZoomablePhotoProps) {
  return (
    <button
      type="button"
      className="project-photo-button"
      onClick={onOpen}
      // what a screen reader says when it lands on the button
      aria-label={`Open full-size image: ${photo.caption}`}
    >
      {/* loading="lazy" = only load the image when you scroll near it, so pages open faster */}
      <img src={photo.src} alt={photo.alt} loading="lazy" />
      {/* the little "View full size" tag that appears on hover (styled in project-detail.css).
          aria-hidden hides it from screen readers since the button already says it */}
      {showZoomLabel && (
        <span className="project-photo-zoom" aria-hidden="true">View full size ↗</span>
      )}
    </button>
  );
}

export default ZoomablePhoto;
