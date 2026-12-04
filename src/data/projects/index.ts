/**
 * The list of all my projects, in the order they show up on the site.
 * To add a new project: make a new file in this folder that exports a Project
 * (copy one of the others as a starting point), import it here, then add it to the list below.
 */
import type { Project } from "../../types/project";
import { easypix } from "./easypix";
import { mindMuseum } from "./mind-museum";
import { photography } from "./photography";
import { dora } from "./dora";

// change the order in this list to change the order on the site
export const projects: Project[] = [easypix, mindMuseum, photography, dora];

/**
 * Finds a project by its URL id (like "dora" from /projects/dora).
 * If there's no project with that id it gives back undefined,
 * and the project page then shows the "not found" message.
 */
export function findProject(id: string | undefined): Project | undefined {
  // .find goes through the list and returns the first project whose id matches
  return projects.find((project) => project.id === id);
}
