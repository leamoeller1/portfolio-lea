import { useEffect, useRef } from "react";
import type { Photo } from "../../types/project";

type LightboxProps = {
  /** Shows each photo's `full` version if it has one, otherwise its `src` */
  photos: Photo[];
  /** Which photo is open, or null when the lightbox is closed */
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

/**
 * Full-size image viewer built on the native <dialog> element.
 * - Esc, the close button, or a click on the dark backdrop closes it.
 * - Left/right arrow keys (or the on-screen arrows) move between photos.
 * - The browser returns focus to the thumbnail that opened it when it closes.
 */
function Lightbox({ photos, index, onClose, onNavigate }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = index !== null;
  const hasSeveral = photos.length > 1;

  // Open or close the <dialog> whenever `index` changes between a number and null
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  // Arrow keys move to the previous/next photo, wrapping around at the ends
  useEffect(() => {
    if (index === null || !hasSeveral) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") onNavigate((index + 1) % photos.length);
      if (event.key === "ArrowLeft") onNavigate((index - 1 + photos.length) % photos.length);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [index, hasSeveral, photos.length, onNavigate]);

  const photo = index === null ? null : photos[index];

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label="Full-size image viewer"
      onClose={onClose}
      onClick={(event) => {
        // A click on the backdrop lands on the <dialog> itself, not its children
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {photo && index !== null && (
        <>
          <figure className="lightbox-figure">
            <img src={photo.full ?? photo.src} alt={photo.alt} />
            <figcaption>
              {photo.caption}
              {hasSeveral && (
                <span className="lightbox-count">
                  {index + 1} / {photos.length}
                </span>
              )}
            </figcaption>
          </figure>

          {hasSeveral && (
            <>
              <button
                type="button"
                className="lightbox-arrow lightbox-prev"
                aria-label="Previous image"
                onClick={() => onNavigate((index - 1 + photos.length) % photos.length)}
              >
                ←
              </button>
              <button
                type="button"
                className="lightbox-arrow lightbox-next"
                aria-label="Next image"
                onClick={() => onNavigate((index + 1) % photos.length)}
              >
                →
              </button>
            </>
          )}
        </>
      )}

      <button type="button" className="lightbox-close" aria-label="Close image" onClick={onClose}>
        ×
      </button>
    </dialog>
  );
}

export default Lightbox;
