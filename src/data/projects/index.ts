/**
 * The list of projects, in the order they appear on the site.
 * To add a project: create a new file in this folder that exports a Project, then add it to this array.
 */
import type { Project } from "../../types/project";
import { easypix } from "./easypix";
import { mindMuseum } from "./mind-museum";
import { photography } from "./photography";
import { dora } from "./dora";

export const projects: Project[] = [easypix, mindMuseum, photography, dora];

/** Finds a project by its URL id, or returns undefined if there is none. */
export function findProject(id: string | undefined): Project | undefined {
  return projects.find((project) => project.id === id);
}
