import { useEffect, useRef } from "react";
import type { Photo } from "../../types/project";

// THE SETTINGS (PROPS) THE LIGHTBOX NEEDS FROM WHATEVER PAGE OPENS IT
type LightboxProps = {
  /** SHOWS EACH PHOTO'S `FULL` VERSION IF IT HAS ONE, OTHERWISE ITS `SRC` */
  photos: Photo[]; // THE WHOLE LIST OF PHOTOS YOU CAN FLICK THROUGH
  /** WHICH PHOTO IS OPEN, OR NULL WHEN THE LIGHTBOX IS CLOSED */
  index: number | null; // THE POSITION IN THE LIST (0 = FIRST PHOTO)
  onClose: () => void; // WHAT TO DO WHEN IT CLOSES
  onNavigate: (index: number) => void; // WHAT TO DO WHEN YOU GO TO ANOTHER PHOTO
};

/**
 * THE BIG IMAGE VIEWER THAT POPS UP OVER THE PAGE WHEN YOU CLICK A PHOTO.
 * IT'S BUILT ON THE BROWSER'S OWN <DIALOG> ELEMENT, WHICH HANDLES A LOT FOR FREE.
 * - ESC, THE CLOSE BUTTON, OR A CLICK ON THE DARK BACKGROUND CLOSES IT.
 * - LEFT/RIGHT ARROW KEYS (OR THE ARROWS ON SCREEN) MOVE BETWEEN PHOTOS.
 * - WHEN IT CLOSES, THE BROWSER PUTS THE KEYBOARD FOCUS BACK ON THE PHOTO YOU CLICKED.
 */
function Lightbox({ photos, index, onClose, onNavigate }: LightboxProps) {
  // A "REF" IS A DIRECT HANDLE ON THE REAL <DIALOG> ELEMENT, SO I CAN CALL
  // ITS OWN OPEN AND CLOSE FUNCTIONS
  const dialogRef = useRef<HTMLDialogElement>(null);
  // IT'S OPEN WHENEVER A PHOTO IS PICKED (INDEX IS A NUMBER AND NOT NULL)
  const isOpen = index !== null;
  // ONLY SHOW ARROWS AND THE "2 / 5" COUNTER IF THERE'S MORE THAN ONE PHOTO
  const hasSeveral = photos.length > 1;

  // OPEN OR CLOSE THE <DIALOG> WHENEVER `INDEX` CHANGES BETWEEN A NUMBER AND NULL.
  // SHOWMODAL() OPENS IT ON TOP OF EVERYTHING AND DARKENS THE PAGE BEHIND IT
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return; // NOT DRAWN YET, NOTHING TO DO

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  // ARROW KEYS MOVE TO THE PREVIOUS/NEXT PHOTO, WRAPPING AROUND AT THE ENDS
  // (SO AFTER THE LAST PHOTO YOU'RE BACK AT THE FIRST ONE)
  useEffect(() => {
    // ONLY LISTEN FOR ARROW KEYS WHILE IT'S OPEN AND THERE'S SOMEWHERE TO GO
    if (index === null || !hasSeveral) return;

    const handleKey = (event: KeyboardEvent) => {
      // % (MODULO) IS THE TRICK FOR WRAPPING AROUND: (LAST + 1) % LENGTH = 0
      if (event.key === "ArrowRight") onNavigate((index + 1) % photos.length);
      // ADDING PHOTOS.LENGTH FIRST STOPS IT FROM GOING NEGATIVE ON THE FIRST PHOTO
      if (event.key === "ArrowLeft") onNavigate((index - 1 + photos.length) % photos.length);
    };

    // START LISTENING TO THE KEYBOARD...
    window.addEventListener("keydown", handleKey);
    // ...AND STOP LISTENING WHEN IT CLOSES OR THE PHOTO CHANGES (CLEANUP),
    // OTHERWISE THE LISTENERS WOULD PILE UP
    return () => window.removeEventListener("keydown", handleKey);
  }, [index, hasSeveral, photos.length, onNavigate]);

  // THE PHOTO THAT'S SHOWING RIGHT NOW (OR NOTHING IF IT'S CLOSED)
  const photo = index === null ? null : photos[index];

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label="Full-size image viewer"
      // THE BROWSER FIRES ONCLOSE WHEN ESC IS PRESSED, SO THE PAGE KNOWS IT'S CLOSED
      onClose={onClose}
      onClick={(event) => {
        // A CLICK ON THE DARK BACKGROUND LANDS ON THE <DIALOG> ITSELF, NOT ON THE PHOTO
        // INSIDE IT, SO IF THE THING CLICKED IS THE DIALOG ITSELF, CLOSE IT
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {/* ONLY DRAW THE PHOTO WHEN ONE IS ACTUALLY PICKED */}
      {photo && index !== null && (
        <>
          <figure className="lightbox-figure">
            {/* USE THE BIG "FULL" IMAGE IF THE PHOTO HAS ONE, IF NOT JUST USE THE NORMAL ONE.
                ?? MEANS "IF THE LEFT SIDE IS EMPTY, USE THE RIGHT SIDE" */}
            <img src={photo.full ?? photo.src} alt={photo.alt} />
            <figcaption>
              {photo.caption}
              {/* THE "3 / 8" COUNTER */}
              {hasSeveral && (
                <span className="lightbox-count">
                  {index + 1} / {photos.length}
                </span>
              )}
            </figcaption>
          </figure>

          {/* THE LEFT AND RIGHT ARROW BUTTONS, SAME WRAP AROUND MATHS AS THE ARROW KEYS */}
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

      {/* THE × CLOSE BUTTON IN THE CORNER */}
      <button type="button" className="lightbox-close" aria-label="Close image" onClick={onClose}>
        ×
      </button>
    </dialog>
  );
}

export default Lightbox;
