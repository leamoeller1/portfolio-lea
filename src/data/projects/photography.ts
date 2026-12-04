/**
 * PROJECT 03: MY PHOTOGRAPHY SERIES, SHOWN AS A BLOG ENTRY WITH ONE SECTION PER PHOTO.
 * THIS FILE IS ONLY THE CONTENT. THE LAYOUT COMES FROM PAGES/PROJECTDETAIL.TSX
 * AND COMPONENTS/PROJECT/PHOTOBLOG.TSX.
 */
// IMPORTING A FILE WITH ?URL AT THE END GIVES ME BACK THE LINK TO THAT FILE
// (VITE COPIES THE FILE INTO THE FINISHED SITE AND HANDLES THE /PORTFOLIO-LEA/ BIT FOR ME).
// ALL MY IMAGES, VIDEOS AND PDFS FOR THIS PROJECT LIVE IN SRC/ASSETS/PROJECTS/PHOTOGRAPHY/
import banner from "../../assets/projects/photography/banner.webp?url";
import photographySeries from "../../assets/projects/photography/photography-series.pdf?url";
import headshot from "../../assets/projects/photography/headshot.jpg?url";
// "THUMB" = A SMALLER VERSION THAT LOADS FAST ON THE PAGE, THE BIG ONE OPENS IN THE LIGHTBOX
import aestheticThumb from "../../assets/projects/photography/aesthetic-thumb.jpg?url";
import aesthetic from "../../assets/projects/photography/aesthetic.jpg?url";
import reading from "../../assets/projects/photography/reading.jpg?url";

// THE PROJECT TYPE FROM TYPES/PROJECT.TS, MAKES SURE I DON'T FORGET ANYTHING
import type { Project } from "../../types/project";

// "EXPORT" MEANS OTHER FILES CAN USE THIS. IT GETS IMPORTED IN DATA/PROJECTS/INDEX.TS
export const photography: Project = {
  // ID = WHAT GOES IN THE URL, SO THIS PROJECT LIVES AT /PROJECTS/3
  id: "3",
  // THE BIG NUMBER SHOWN ON THE SITE
  number: "03",
  title: "Photography Series",
  // THE WIDE PICTURE USED ON THE HOME PAGE (FEATURED WORK)
  banner,
  // THE ONE LINER ON THE PROJECTS LIST
  shortDescription: "Three final images exploring portraiture, visual atmosphere, and the personal meaning of reading.",
  // THE "ABOUT THE PROJECT" PARAGRAPH ON THE PROJECT PAGE
  description: "This photography assignment brings together three final images: an approachable professional headshot, a church tower framed by trees and textured sky, and a bookshelf that represents a personal love of reading. The accompanying essay reflects on how composition, available light, aperture, shutter speed, and ISO shape each image, then explains the crops and tonal and colour edits used to guide attention while keeping the photographs natural and recognizable.",
  // THE LITTLE TAGS FOR THE SKILLS AND TOOLS I USED
  technologies: ["Photography", "Portraiture", "Visual composition", "Image editing"],
  // THE PDF DOWNLOAD BUTTONS UNDER THE DESCRIPTION
  documents: [
    { title: "Photography series essay (PDF)", href: photographySeries },
  ],
  // MY OWN TEXT, COPIED WORD FOR WORD FROM MY PHOTOGRAPHIC SERIES ESSAY.
  // EACH ENTRY = ONE HEADING + ONE PHOTO + THE PARAGRAPHS ABOUT IT
  photoBlog: {
    entries: [
      // TO DO: ADD THE FULL-SIZED EDITED IMAGE AND SET `FULL` ON THIS PHOTO
      {
        heading: "1. Professional headshot",
        photo: {
          src: headshot,
          alt: "Professional portrait of Lea against a softly blurred outdoor background",
          caption: "Professional headshot",
        },
        paragraphs: [
          "For my headshot, I wanted to look approachable while still presenting myself professionally. As an Interaction and Experience Design student, I wanted an image suitable for my portfolio and potential professional opportunities. My plain dark top keeps attention on my face, while the simple necklace adds a personal detail without becoming distracting. The background adds color and depth, but its softer appearance keeps me as the main focus.",
          "The photograph was taken using an iPhone 17 Pro Max, with a 48 mm equivalent focal length, an aperture of f/1.78, ISO 100 and a shutter speed of 1/657 second. These were the camera’s recorded settings. As explained in the Image Capture slides, a wide aperture allows more light through the lens, while a fast shutter speed creates a shorter exposure and reduces movement blur. ISO 100 helps keep image noise low. The soft lighting on my face avoids harsh shadows and makes my features clearly visible, which is important for a professional portrait.",
          "During editing, I cropped out the dark window edge on the left to remove a distraction and bring more attention to my face. I reduced Exposure to -2, increased Brilliance to +33, reduced Highlights to -4 and increased Shadows and Contrast to +4. These adjustments helped balance the lighter background with the darker areas of my clothing. I also increased Saturation to +3, Warmth to +10 and Tint to +2 to give the image a slightly warmer finish. My aim was to improve the photograph while keeping my appearance natural. No composite was created.",
        ],
      },
      {
        heading: "2. Aesthetic shot",
        photo: {
          src: aestheticThumb,
          // THE BIG VERSION THAT OPENS WHEN YOU CLICK
          full: aesthetic,
          alt: "Church tower framed by leafy trees beneath a textured blue sky",
          caption: "Aesthetic photograph",
        },
        paragraphs: [
          "For my aesthetic photograph, I chose a church tower surrounded by trees beneath a blue, cloud-filled sky. I liked the contrast between the straight lines of the architecture and the softer shapes of the trees and clouds. The tower provides a point of interest, while the surrounding greenery frames it. My idea was to capture the cool architecture but also find a way to implement other textures. As I was walking around the area and found this specific angle I thought the contrast, colors, and composition here, were really interesting to look at.",
          "The recorded settings were an aperture of f/1.6, ISO 50 and a shutter speed of 1/4608 second. The wide aperture allows plenty of light into the camera, while the very fast shutter speed limits the exposure in bright daylight. ISO 50 keeps sensitivity low, which suits a well-lit outdoor scene. The fast shutter speed also reduces the chance of movement blur in the leaves. The available daylight makes the architecture and foliage visible while providing contrast between the trees and sky.",
          "I used a narrower crop to give more emphasis to the tower and clouds. I reduced Exposure to -9 and Highlights to -13 to control the brighter areas. Increasing Brilliance to +39, Shadows to +5 and Brightness to +15 helped lift detail in the darker parts of the scene. Contrast +13 and Black Point +20 gave the image more depth.",
          "I increased Saturation to +12 and Vibrance to +3 to strengthen the blue and green colors. Warmth +8 and Tint +6 adjusted the overall color balance. Definition +12 emphasized the textures of the clouds, stone and foliage, while Vignette +16 slightly darkened the edges to draw attention towards the center. These edits made the photograph more striking while preserving the original scene. No composite was created.",
        ],
      },
      // TO DO: ADD THE FULL-SIZED EDITED IMAGE AND SET `FULL` ON THIS PHOTO
      {
        heading: "3. Passion",
        photo: {
          src: reading,
          alt: "A colorful bookshelf filled with a personal collection of books",
          caption: "Passion: reading",
          wide: true,
        },
        paragraphs: [
          "For my passion photograph, I chose a close up of a small chunk of my personal book collection. I have been collecting books since I was very young, and I thought the overflowing bookshelf would be a perfect way to represent my love for reading. Books communicate this passion directly, without requiring me to appear in the image. The variety of titles and colors make the collection feel personal and suggests an ongoing interest rather than a single reading experience. I wanted the photograph to show how my books occupy a place in my everyday life, even if I wasn’t allowed to bring them all across continents.",
          "The recorded settings were an aperture of f/1.78, ISO 800 and a shutter speed of 1/30 second. These settings suit an indoor scene with less available light. The wide aperture lets light through the lens, while the slower shutter speed allows a longer exposure. ISO 800 helps produce a brighter image, although higher ISO can increase noise. The slower shutter speed also makes camera movement more noticeable. For this photograph, keeping the book spines and titles clear was important because they communicate the subject. I gave my mom strict instructions for the composition and all camera settings.",
          "During editing, I cropped away the baskets above the shelf and the surrounding furniture. This removed unrelated objects and allowed the books to fill the frame. The horizontal crop also draws attention to the repeated vertical lines of the spines.",
          "I reduced Exposure to -17 and Highlights to -20, while increasing Brilliance and Shadows to +15 and Brightness to +17. These adjustments balanced the lighter areas with detail in the darker books. Contrast +30 and Black Point +20 strengthened the separation between the spines. Saturation +4 added a small color boost, while Tint +4 adjusted the color balance. I wanted the final image to feel colorful and inviting while keeping the titles readable. This photograph was not a composite.",
        ],
      },
    ],
    // THE CLOSING PARAGRAPH AT THE VERY END OF THE BLOG
    outro: [
      "For delivery, I kept separate pre-edit and post-edit versions and created a thumbnail of each edited photograph below 500 KB. The Image Editing Theory slides explain how JPEG compression reduces file size. Smaller thumbnails are useful for the portfolio because they load more quickly, while visitors can open the larger versions to see more detail.",
    ],
  },
};
