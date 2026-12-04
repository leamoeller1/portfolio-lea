/** Project 02: Mind Museum, a VR study tool concept (work in progress). */
import banner from "../../assets/projects/mind-museum/banner.webp?url";
import brainModel from "../../assets/projects/mind-museum/brain-model.jpg?url";
import unityBrain from "../../assets/projects/mind-museum/unity-brain.jpg?url";

import type { Project } from "../../types/project";

export const mindMuseum: Project = {
  id: "2",
  number: "02",
  title: "Mind Museum",
  status: "Work in progress",
  banner,
  shortDescription: "A VR museum where psychology and neuroscience students can walk around, interact with different parts of the brain, and save their own notes to study later.",
  // DRAFT: drafted from Lea's explanation; Lea to check and rewrite in her own words.
  description: "Mind Museum is an alternative study tool for people in fields like psychology or neuroscience. It is a VR experience where you can walk around a museum and view and interact with different parts of the brain. You can also add your own notes and go back to review them later to keep studying, kind of like virtual flash cards. Initial exploration has included Unity first-person and museum templates alongside downloadable 3D brain models.",
  technologies: ["Concept development", "Unity", "3D brain model", "VR"],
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
