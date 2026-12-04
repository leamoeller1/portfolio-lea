import { useEffect, useRef } from "react";
import type { Photo } from "../../types/project";

// the settings (props) the Lightbox needs from whatever page opens it
type LightboxProps = {
  /** Shows each photo's `full` version if it has one, otherwise its `src` */
  photos: Photo[]; // the whole list of photos you can flick through
  /** Which photo is open, or null when the lightbox is closed */
  index: number | null; // the position in the list (0 = first photo)
  onClose: () => void; // what to do when it closes
  onNavigate: (index: number) => void; // what to do when you go to another photo
};

/**
 * The big image viewer that pops up over the page when you click a photo.
 * It's built on the browser's own <dialog> element, which handles a lot for free.
 * - Esc, the close button, or a click on the dark background closes it.
 * - Left/right arrow keys (or the arrows on screen) move between photos.
 * - When it closes, the browser puts the keyboard focus back on the photo you clicked.
 */
function Lightbox({ photos, index, onClose, onNavigate }: LightboxProps) {
  // a "ref" is a direct handle on the real <dialog> element, so I can call
  // its own open and close functions
  const dialogRef = useRef<HTMLDialogElement>(null);
  // it's open whenever a photo is picked (index is a number and not null)
  const isOpen = index !== null;
  // only show arrows and the "2 / 5" counter if there's more than one photo
  const hasSeveral = photos.length > 1;

  // Open or close the <dialog> whenever `index` changes between a number and null.
  // showModal() opens it on top of everything and darkens the page behind it
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return; // not drawn yet, nothing to do

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  // Arrow keys move to the previous/next photo, wrapping around at the ends
  // (so after the last photo you're back at the first one)
  useEffect(() => {
    // only listen for arrow keys while it's open and there's somewhere to go
    if (index === null || !hasSeveral) return;

    const handleKey = (event: KeyboardEvent) => {
      // % (modulo) is the trick for wrapping around: (last + 1) % length = 0
      if (event.key === "ArrowRight") onNavigate((index + 1) % photos.length);
      // adding photos.length first stops it from going negative on the first photo
      if (event.key === "ArrowLeft") onNavigate((index - 1 + photos.length) % photos.length);
    };

    // start listening to the keyboard...
    window.addEventListener("keydown", handleKey);
    // ...and stop listening when it closes or the photo changes (cleanup),
    // otherwise the listeners would pile up
    return () => window.removeEventListener("keydown", handleKey);
  }, [index, hasSeveral, photos.length, onNavigate]);

  // the photo that's showing right now (or nothing if it's closed)
  const photo = index === null ? null : photos[index];

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label="Full-size image viewer"
      // the browser fires onClose when Esc is pressed, so the page knows it's closed
      onClose={onClose}
      onClick={(event) => {
        // A click on the dark background lands on the <dialog> itself, not on the photo
        // inside it, so if the thing clicked is the dialog itself, close it
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {/* only draw the photo when one is actually picked */}
      {photo && index !== null && (
        <>
          <figure className="lightbox-figure">
            {/* use the big "full" image if the photo has one, if not just use the normal one.
                ?? means "if the left side is empty, use the right side" */}
            <img src={photo.full ?? photo.src} alt={photo.alt} />
            <figcaption>
              {photo.caption}
              {/* the "3 / 8" counter */}
              {hasSeveral && (
                <span className="lightbox-count">
                  {index + 1} / {photos.length}
                </span>
              )}
            </figcaption>
          </figure>

          {/* the left and right arrow buttons, same wrap around maths as the arrow keys */}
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

      {/* the × close button in the corner */}
      <button type="button" className="lightbox-close" aria-label="Close image" onClick={onClose}>
        ×
      </button>
    </dialog>
  );
}

export default Lightbox;
