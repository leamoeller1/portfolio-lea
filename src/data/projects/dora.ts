/**
 * PROJECT 04: DESIGN EXPLORATIONS.
 * IT HAS TWO PARTS: THE GROUP PROTOTYPE (PART 1) AND DORA, MY OWN DIRECTION (PART 2).
 * THIS FILE IS ONLY THE CONTENT (WORDS, IMAGES, PDFS). THE LAYOUT COMES FROM PAGES/PROJECTDETAIL.TSX
 * AND COMPONENTS/PROJECT/PROJECTPARTS.TSX.
 */
// IMPORTING A FILE WITH ?URL AT THE END GIVES ME BACK THE LINK TO THAT FILE
// (VITE COPIES THE FILE INTO THE FINISHED SITE AND HANDLES THE /PORTFOLIO-LEA/ BIT FOR ME).
// ALL MY IMAGES, VIDEOS AND PDFS FOR THIS PROJECT LIVE IN SRC/ASSETS/PROJECTS/DORA/
import banner from "../../assets/projects/dora/banner.webp?url";
import assignment3GroupEssay from "../../assets/projects/dora/assignment3-group-essay.pdf?url";
import prototype from "../../assets/projects/dora/prototype.jpg?url";

// THE PROJECT TYPE FROM TYPES/PROJECT.TS, MAKES SURE I DON'T FORGET ANYTHING
import type { Project } from "../../types/project";

// "EXPORT" MEANS OTHER FILES CAN USE THIS. IT GETS IMPORTED IN DATA/PROJECTS/INDEX.TS
export const dora: Project = {
  // ID = WHAT GOES IN THE URL, SO THIS PROJECT LIVES AT /PROJECTS/4
  id: "4",
  // THE BIG NUMBER SHOWN ON THE SITE
  number: "04",
  title: "Design Explorations and Prototyping",
  // THE WIDE PICTURE USED ON THE HOME PAGE (FEATURED WORK)
  banner,
  // THE ONE LINER ON THE PROJECTS LIST
  shortDescription: "A group low-fidelity prototype, followed by my own direction: DORA, an app that makes a shared dish dryer more roommate friendly.",
  // DRAFT: THE DESCRIPTION AND PART 2 WERE DRAFTED FROM LEA'S EXPLANATION; LEA TO CHECK AND REWRITE IN HER OWN WORDS.
  // THE "ABOUT THE PROJECT" PARAGRAPH ON THE PROJECT PAGE
  description: "This project has two parts. First, our group created a low-fidelity prototype together. For the final assignment, each group member branched off in a different direction. I chose to design DORA, an app for a dish dryer that makes it more roommate friendly.",
  // THE LITTLE TAGS FOR THE SKILLS AND TOOLS I USED
  technologies: ["Group design", "Ideation", "Low-fidelity prototyping", "User research", "App design"],
  // THE PDF DOWNLOAD BUTTONS UNDER THE DESCRIPTION
  documents: [
    { title: "Assignment 3 group essay (PDF)", href: assignment3GroupEssay },
  ],
  // THE NUMBERED PARTS, EACH ONE BECOMES ITS OWN BLOCK ON THE PAGE (SEE PROJECTPARTS.TSX)
  parts: [
    {
      // PART 1: WHAT WE DID AS A GROUP
      label: "PART 1 · GROUP WORK",
      heading: "Low-fidelity prototype",
      paragraphs: [
        "Our group explored a design intervention through brainstorming, mind mapping, gathering responses, and low-fidelity prototyping. We iterated from a physical cardboard mock-up toward a paper animation, considering how interaction might invite feedback from future users. The project documents the exploration and decisions behind an early concept rather than a finished product.",
      ],
      photos: [
        {
          src: prototype,
          alt: "Photo of the cardboard prototype with a display opening and blue power button",
          caption: "Our cardboard prototype",
        },
      ],
    },
    {
      // PART 2: MY OWN IDEA, DORA
      label: "PART 2 · MY DIRECTION",
      heading: "DORA: a roommate-friendly dish dryer",
      // SHOWS THE LITTLE "WORK IN PROGRESS" PILL NEXT TO THE HEADING
      status: "Work in progress",
      paragraphs: [
        "After getting lots of feedback that students often feel like their and their roommates' dishes fill up the drying rack too quickly, and there is never any room, I chose to make an app for the dish dryer to make it more roommate friendly.",
        "DORA stands for Dish Organization and Rapid Air-dry. With the app, everyone can connect to the dryer from their phone, see when it is being used, and get notified when a cycle is complete.",
        "I am still designing the app and the physical prototype, but I have lots of drawings, so the concept is there.",
      ],
      photos: [
        {
          src: banner,
          alt: "DORA concept board: hand-drawn sketches of the dish dryer beside two phone screens of the DORA app",
          caption: "DORA concept: sketches and early app screens",
        },
      ],
      // TO DO: REPLACE WITH MY CONCEPT DRAWINGS ONCE I ADD THEM.
      // UNTIL THEN THIS SHOWS A DASHED "COMING SOON" BOX
      placeholder: "Concept drawings coming soon",
    },
  ],
};
