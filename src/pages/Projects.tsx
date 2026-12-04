/**
 * THE PROJECTS PAGE: A LIST OF ALL MY PROJECTS, EACH ONE IS A BIG CARD THAT LINKS TO ITS OWN PAGE.
 * THE LIST COMES FROM DATA/PROJECTS/INDEX.TS, SO NEW PROJECTS SHOW UP HERE BY THEMSELVES.
 */
import { Link } from "react-router-dom";
import { projects } from "../data/projects";

function Projects() {
  return (
    <section className="page-section">
      <div className="container">

        <p className="eyebrow">MY WORK</p>
        <h1 className="page-title">Projects</h1>

        <p className="page-introduction">
          A few things I've been working on.
        </p>

        {/* ONE CARD PER PROJECT */}
        <div className="all-projects">

          {projects.map((project) => (
            <Link
              // THE LINK GOES TO THAT PROJECT'S OWN PAGE, LIKE /PROJECTS/2
              to={`/projects/${project.id}`}
              className="large-project-card"
              key={project.id}
            >

              <span className="large-project-number">
                {project.number}
              </span>

              {/* LEFT: THE NUMBER, MIDDLE: TITLE AND ONE LINER, RIGHT: THE ARROW */}
              <div>
                <h2>{project.title}</h2>
                <p>{project.shortDescription}</p>
              </div>

              <span className="large-project-arrow">
                →
              </span>

            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;
