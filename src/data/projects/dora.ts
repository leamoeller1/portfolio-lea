/** Project 04: Design Explorations — group prototype (part 1) and DORA, Lea's own direction (part 2). */
import banner from "../../assets/projects/dora/banner.webp?url";
import assignment3GroupEssay from "../../assets/projects/dora/assignment3-group-essay.pdf?url";
import prototype from "../../assets/projects/dora/prototype.jpg?url";

import type { Project } from "../../types/project";

export const dora: Project = {
  id: "4",
  number: "04",
  title: "Design Explorations and Prototyping",
  banner,
  shortDescription: "A group low-fidelity prototype, followed by my own direction: DORA, an app that makes a shared dish dryer more roommate friendly.",
  // DRAFT: the description and part 2 were drafted from Lea's explanation; Lea to check and rewrite in her own words.
  description: "This project has two parts. First, our group created a low-fidelity prototype together. For the final assignment, each group member branched off in a different direction. I chose to design DORA, an app for a dish dryer that makes it more roommate friendly.",
  technologies: ["Group design", "Ideation", "Low-fidelity prototyping", "User research", "App design"],
  documents: [
    { title: "Assignment 3 group essay (PDF)", href: assignment3GroupEssay },
  ],
  parts: [
    {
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
      label: "PART 2 · MY DIRECTION",
      heading: "DORA: a roommate-friendly dish dryer",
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
      // TODO: replace with Lea's concept drawings once added
      placeholder: "Concept drawings coming soon",
    },
  ],
};
