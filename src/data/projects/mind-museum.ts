/**
 * Project 02: Mind Museum, my VR study tool idea (still a work in progress).
 * This file is only the content. The layout comes from pages/ProjectDetail.tsx
 * and components/project/ProjectGallery.tsx.
 */
// importing a file with ?url at the end gives me back the link to that file
// (Vite copies the file into the finished site and handles the /portfolio-lea/ bit for me).
// all my images, videos and PDFs for this project live in src/assets/projects/mind-museum/
import banner from "../../assets/projects/mind-museum/banner.webp?url";
import brainModel from "../../assets/projects/mind-museum/brain-model.jpg?url";
import unityBrain from "../../assets/projects/mind-museum/unity-brain.jpg?url";

// the Project template from types/project.ts. it makes sure I don't forget anything
import type { Project } from "../../types/project";

// "export" means other files can use this. it gets imported in data/projects/index.ts
export const mindMuseum: Project = {
  // id = what goes in the URL, so this project lives at /projects/2
  id: "2",
  // the big number shown on the site
  number: "02",
  title: "Mind Museum",
  // shows the little "Work in progress" pill next to the title
  status: "Work in progress",
  // the wide picture used on the home page (Featured Work)
  banner,
  // the one liner on the Projects list
  shortDescription: "A VR museum where psychology and neuroscience students can walk around, interact with different parts of the brain, and save their own notes to study later.",
  // draft: drafted from Lea's explanation; Lea to check and rewrite in her own words.
  // the "About the project" paragraph on the project page
  description: "Mind Museum is an alternative study tool for people in fields like psychology or neuroscience. It is a VR experience where you can walk around a museum and view and interact with different parts of the brain. You can also add your own notes and go back to review them later to keep studying, kind of like virtual flash cards. Initial exploration has included Unity first-person and museum templates alongside downloadable 3D brain models.",
  // the little tags for the skills and tools I used
  technologies: ["Concept development", "Unity", "3D brain model", "VR"],
  // the photo grid at the top of the page.
  // wide: true makes a photo stretch across the whole grid instead of sitting side by side
  gallery: [
    {
      src: brainModel,
      alt: "Photograph of a labeled 3D brain model",
      caption: "Reference: labelled 3D brain model",
      wide: true,
    },
    {
      src: unityBrain,
      alt: "Screenshot of a colour-coded 3D brain model with labelled regions in the Unity editor",
      caption: "Exploring a downloadable 3D brain model in Unity",
      wide: true,
    },
  ],
};
