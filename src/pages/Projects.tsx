/**
 * The Projects page: a list of all my projects, each one is a big card that links to its own page.
 * The list comes from data/projects/index.ts, so new projects show up here by themselves.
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

        {/* one card per project */}
        <div className="all-projects">

          {projects.map((project) => (
            <Link
              // the link goes to that project's own page, like /projects/2
              to={`/projects/${project.id}`}
              className="large-project-card"
              key={project.id}
            >

              <span className="large-project-number">
                {project.number}
              </span>

              {/* left: the number, middle: title and one liner, right: the arrow */}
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
