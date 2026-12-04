/** Projects page: a list of every project, each linking to its own page. */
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

        <div className="all-projects">

          {projects.map((project) => (
            <Link
              to={`/projects/${project.id}`}
              className="large-project-card"
              key={project.id}
            >

              <span className="large-project-number">
                {project.number}
              </span>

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
