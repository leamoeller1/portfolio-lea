/**
 * Project 04: Design Explorations.
 * It has two parts: the group prototype (part 1) and DORA, my own direction (part 2).
 * This file is only the content (words, images, PDFs). The layout comes from pages/ProjectDetail.tsx
 * and components/project/ProjectParts.tsx.
 */
// importing a file with ?url at the end gives me back the link to that file
// (Vite copies the file into the finished site and handles the /portfolio-lea/ bit for me).
// all my images, videos and PDFs for this project live in src/assets/projects/dora/
import banner from "../../assets/projects/dora/banner.webp?url";
import assignment3GroupEssay from "../../assets/projects/dora/assignment3-group-essay.pdf?url";
import prototype from "../../assets/projects/dora/prototype.jpg?url";

// the Project template from types/project.ts. it makes sure I don't forget anything
import type { Project } from "../../types/project";

// "export" means other files can use this. it gets imported in data/projects/index.ts
export const dora: Project = {
  // id = what goes in the URL, so this project lives at /projects/4
  id: "4",
  // the big number shown on the site
  number: "04",
  title: "Design Explorations and Prototyping",
  // the wide picture used on the home page (Featured Work)
  banner,
  // the one liner on the Projects list
  shortDescription: "A group low-fidelity prototype, followed by my own direction: DORA, an app that makes a shared dish dryer more roommate friendly.",
  // draft: the description and part 2 were drafted from Lea's explanation; Lea to check and rewrite in her own words.
  // the "About the project" paragraph on the project page
  description: "This project has two parts. First, our group created a low-fidelity prototype together. For the final assignment, each group member branched off in a different direction. I chose to design DORA, an app for a dish dryer that makes it more roommate friendly.",
  // the little tags for the skills and tools I used
  technologies: ["Group design", "Ideation", "Low-fidelity prototyping", "User research", "App design"],
  // the PDF download buttons under the description
  documents: [
    { title: "Assignment 3 group essay (PDF)", href: assignment3GroupEssay },
  ],
  // the numbered parts, each one becomes its own block on the page (see ProjectParts.tsx)
  parts: [
    {
      // part 1: what we did as a group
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
      // part 2: my own idea, DORA
      label: "PART 2 · MY DIRECTION",
      heading: "DORA: a roommate-friendly dish dryer",
      // shows the little "Work in progress" pill next to the heading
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
      // to do: replace with my concept drawings once I add them.
      // until then this shows a dashed "coming soon" box
      placeholder: "Concept drawings coming soon",
    },
  ],
};
