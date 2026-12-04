/**
 * PROJECT 02: MIND MUSEUM, MY VR STUDY TOOL IDEA (STILL A WORK IN PROGRESS).
 * THIS FILE IS ONLY THE CONTENT. THE LAYOUT COMES FROM PAGES/PROJECTDETAIL.TSX
 * AND COMPONENTS/PROJECT/PROJECTGALLERY.TSX.
 */
// IMPORTING A FILE WITH ?URL AT THE END GIVES ME BACK THE LINK TO THAT FILE
// (VITE COPIES THE FILE INTO THE FINISHED SITE AND HANDLES THE /PORTFOLIO-LEA/ BIT FOR ME).
// ALL MY IMAGES, VIDEOS AND PDFS FOR THIS PROJECT LIVE IN SRC/ASSETS/PROJECTS/MIND-MUSEUM/
import banner from "../../assets/projects/mind-museum/banner.webp?url";
import brainModel from "../../assets/projects/mind-museum/brain-model.jpg?url";
import unityBrain from "../../assets/projects/mind-museum/unity-brain.jpg?url";

// THE PROJECT TYPE FROM TYPES/PROJECT.TS, MAKES SURE I DON'T FORGET ANYTHING
import type { Project } from "../../types/project";

// "EXPORT" MEANS OTHER FILES CAN USE THIS. IT GETS IMPORTED IN DATA/PROJECTS/INDEX.TS
export const mindMuseum: Project = {
  // ID = WHAT GOES IN THE URL, SO THIS PROJECT LIVES AT /PROJECTS/2
  id: "2",
  // THE BIG NUMBER SHOWN ON THE SITE
  number: "02",
  title: "Mind Museum",
  // SHOWS THE LITTLE "WORK IN PROGRESS" PILL NEXT TO THE TITLE
  status: "Work in progress",
  // THE WIDE PICTURE USED ON THE HOME PAGE (FEATURED WORK)
  banner,
  // THE ONE LINER ON THE PROJECTS LIST
  shortDescription: "A VR museum where psychology and neuroscience students can walk around, interact with different parts of the brain, and save their own notes to study later.",
  // DRAFT: DRAFTED FROM LEA'S EXPLANATION; LEA TO CHECK AND REWRITE IN HER OWN WORDS.
  // THE "ABOUT THE PROJECT" PARAGRAPH ON THE PROJECT PAGE
  description: "Mind Museum is an alternative study tool for people in fields like psychology or neuroscience. It is a VR experience where you can walk around a museum and view and interact with different parts of the brain. You can also add your own notes and go back to review them later to keep studying, kind of like virtual flash cards. Initial exploration has included Unity first-person and museum templates alongside downloadable 3D brain models.",
  // THE LITTLE TAGS FOR THE SKILLS AND TOOLS I USED
  technologies: ["Concept development", "Unity", "3D brain model", "VR"],
  // THE PHOTO GRID AT THE TOP OF THE PAGE.
  // WIDE: TRUE MAKES A PHOTO STRETCH ACROSS THE WHOLE GRID INSTEAD OF SITTING SIDE BY SIDE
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
