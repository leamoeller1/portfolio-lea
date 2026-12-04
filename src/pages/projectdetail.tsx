/**
 * Project page (/projects/:id). Looks up the project by its id, then shows:
 *   1. title (+ status tag)
 *   2. a video or photo gallery, if the project has one
 *   3. "About the project": description, tags and document links
 *   4. any extra content blocks the project has: parts, photo blog, video blog
 * Each block is its own component in components/project/.
 */
import { Link, useParams } from "react-router-dom";
import { findProject } from "../data/projects";
import ProjectGallery from "../components/project/ProjectGallery";
import ProjectParts from "../components/project/ProjectParts";
import PhotoBlog from "../components/project/PhotoBlog";
import VideoBlog from "../components/project/VideoBlog";
import StatusTag from "../components/ui/StatusTag";

function ProjectDetail() {
  const { id } = useParams();
  const project = findProject(id);

  if (!project) {
    return (
      <section className="page-section">
        <div className="container narrow-container">
          <h1 className="page-title">Project not found</h1>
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

        <p className="eyebrow">PROJECT {project.number}</p>

        <h1 className="page-title">
          {project.title}
          {project.status && <StatusTag label={project.status} />}
        </h1>

        {project.video && (
          <video
            className="project-detail-video"
            controls
            playsInline
            preload="metadata"
            aria-label={`${project.title} project video`}
          >
            <source src={project.video} type="video/mp4" />
            Your browser does not support embedded videos.
          </video>
        )}

        {project.gallery && <ProjectGallery photos={project.gallery} />}

        <div className="project-detail-content">
          <div>
            <p className="eyebrow">ABOUT THE PROJECT</p>
          </div>

          <div>
            <p>{project.description}</p>

            <div className="detail-tags">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            {project.documents && (
              <div className="project-documents">
                {project.documents.map((document) => (
                  <a key={document.href} href={document.href} target="_blank" rel="noreferrer">
                    {document.title} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {project.parts && <ProjectParts parts={project.parts} />}
        {project.photoBlog && <PhotoBlog blog={project.photoBlog} />}
        {project.videoBlog && <VideoBlog blog={project.videoBlog} />}

      </div>
    </section>
  );
}

export default ProjectDetail;
