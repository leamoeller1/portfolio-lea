/**
 * THE LIST OF ALL MY PROJECTS, IN THE ORDER THEY SHOW UP ON THE SITE.
 * TO ADD A NEW PROJECT: MAKE A NEW FILE IN THIS FOLDER THAT EXPORTS A PROJECT
 * (COPY ONE OF THE OTHERS AS A STARTING POINT), IMPORT IT HERE, THEN ADD IT TO THE LIST BELOW.
 */
import type { Project } from "../../types/project";
import { easypix } from "./easypix";
import { mindMuseum } from "./mind-museum";
import { photography } from "./photography";
import { dora } from "./dora";

// CHANGE THE ORDER IN THIS LIST TO CHANGE THE ORDER ON THE SITE
export const projects: Project[] = [easypix, mindMuseum, photography, dora];

/**
 * FINDS A PROJECT BY ITS URL ID (LIKE "DORA" FROM /PROJECTS/DORA).
 * IF THERE'S NO PROJECT WITH THAT ID IT GIVES BACK UNDEFINED,
 * AND THE PROJECT PAGE THEN SHOWS THE "NOT FOUND" MESSAGE.
 */
export function findProject(id: string | undefined): Project | undefined {
  // .FIND GOES THROUGH THE LIST AND RETURNS THE FIRST PROJECT WHOSE ID MATCHES
  return projects.find((project) => project.id === id);
}
