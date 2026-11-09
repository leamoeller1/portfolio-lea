import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";

function ProjectDetail() {
  const { id } = useParams();

  const project = projects.find(
    (project) => project.id === id
  );

  if (!project) {
    return (
      <section className="page-section">
        <div className="container narrow-container">
          <h1 className="page-title">
            Project not found
          </h1>

          <Link to="/projects" className="text-link">
            ← Back to projects
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="project-detail">
      <div className="container narrow-container">

        <Link to="/projects" className="back-link">
          ← Back to projects
        </Link>

        <p className="eyebrow">
          PROJECT {project.number}
        </p>

        <h1 className="page-title">
          {project.title}
        </h1>

        <div className="project-detail-image">
          <span>Project Image</span>
        </div>

        <div className="project-detail-content">

          <div>
            <p className="eyebrow">ABOUT THE PROJECT</p>
          </div>

          <div>
            <p>
              {project.description}
            </p>

            <p>
              
            </p>

            <div className="detail-tags">
              {project.technologies.map((technology) => (
                <span key={technology}>
                  {technology}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default ProjectDetail;
