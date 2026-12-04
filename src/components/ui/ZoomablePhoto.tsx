/**
 * A PHOTO THUMBNAIL YOU CAN CLICK TO SEE IT BIG.
 * IT'S A REAL <BUTTON> (NOT JUST A CLICKABLE PICTURE) SO IT ALSO WORKS WITH
 * THE KEYBOARD (TAB + ENTER) AND WITH SCREEN READERS.
 * CLICKING IT RUNS ONOPEN, WHICH OPENS THE LIGHTBOX (THE BIG IMAGE VIEWER).
 */
// "IMPORT TYPE" = I ONLY NEED THE SHAPE OF A PHOTO HERE, NOT ANY REAL CODE
import type { Photo } from "../../types/project";

// THE SETTINGS (PROPS) THIS COMPONENT TAKES
type ZoomablePhotoProps = {
  photo: Photo; // WHICH PHOTO TO SHOW
  onOpen: () => void; // WHAT TO DO WHEN IT'S CLICKED
  /** SHOWS A "VIEW FULL SIZE" TAG ON HOVER */
  showZoomLabel?: boolean; // THE ? MEANS IT'S OPTIONAL
};

// SHOWZOOMLABEL = TRUE MEANS: IF I DON'T SAY ANYTHING, SHOW THE LABEL
function ZoomablePhoto({ photo, onOpen, showZoomLabel = true }: ZoomablePhotoProps) {
  return (
    <button
      type="button"
      className="project-photo-button"
      onClick={onOpen}
      // WHAT A SCREEN READER SAYS WHEN IT LANDS ON THE BUTTON
      aria-label={`Open full-size image: ${photo.caption}`}
    >
      {/* LOADING="LAZY" = ONLY LOAD THE IMAGE WHEN YOU SCROLL NEAR IT, SO PAGES OPEN FASTER */}
      <img src={photo.src} alt={photo.alt} loading="lazy" />
      {/* THE LITTLE "VIEW FULL SIZE" TAG THAT APPEARS ON HOVER (STYLED IN PROJECT-DETAIL.CSS).
          ARIA-HIDDEN HIDES IT FROM SCREEN READERS SINCE THE BUTTON ALREADY SAYS IT */}
      {showZoomLabel && (
        <span className="project-photo-zoom" aria-hidden="true">View full size ↗</span>
      )}
    </button>
  );
}

export default ZoomablePhoto;
