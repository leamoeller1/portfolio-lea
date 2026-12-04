/**
 * The page for one project (/projects/:id). One page layout works for all my projects:
 * it looks up the project by the id in the URL, then shows:
 *   1. title (+ status tag)
 *   2. a video or photo gallery, if the project has one
 *   3. "About the project": description, tags and document links
 *   4. any extra content blocks the project has: parts, photo blog, video blog
 * Each block is its own component in components/project/.
 * A block only shows up if the project's data file actually has it,
 * so every project page can look a bit different.
 */
// useParams reads the changing bits of the URL, here the :id
import { Link, useParams } from "react-router-dom";
import { findProject } from "../data/projects";
import ProjectGallery from "../components/project/ProjectGallery";
import ProjectParts from "../components/project/ProjectParts";
import PhotoBlog from "../components/project/PhotoBlog";
import VideoBlog from "../components/project/VideoBlog";
import StatusTag from "../components/ui/StatusTag";

function ProjectDetail() {
  // get the id out of the URL, so for /projects/2 the id is "2"
  const { id } = useParams();
  // find the project with that id in my project list (data/projects/index.ts)
  const project = findProject(id);

  // if there's no project with that id (like a typo in the URL),
  // show a "not found" message instead and stop here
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

        {/* back link at the top */}
        <Link to="/projects" className="back-link">
          ← Back to projects
        </Link>

        <p className="eyebrow">PROJECT {project.number}</p>

        {/* the title, plus the little status pill if the project has one */}
        <h1 className="page-title">
          {project.title}
          {project.status && <StatusTag label={project.status} />}
        </h1>

        {/* the video, only if the project has one.
            controls = show play/pause etc, playsInline = don't force fullscreen on iPhones,
            preload="metadata" = only load the length and first frame until someone presses play (saves data) */}
        {project.video && (
          <video
            className="project-detail-video"
            controls
            playsInline
            preload="metadata"
            aria-label={`${project.title} project video`}
          >
            <source src={project.video} type="video/mp4" />
            {/* this text only shows in really old browsers that can't play video */}
            Your browser does not support embedded videos.
          </video>
        )}

        {/* the photo grid, only if the project has one */}
        {project.gallery && <ProjectGallery photos={project.gallery} />}

        {/* "About the project": label on the left, description, tags and PDFs on the right */}
        <div className="project-detail-content">
          <div>
            <p className="eyebrow">ABOUT THE PROJECT</p>
          </div>

          <div>
            <p>{project.description}</p>

            {/* one little tag for each skill or tool */}
            <div className="detail-tags">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            {/* the PDF links, they open in a new tab. the ↗ arrow is just decoration so it's hidden from screen readers */}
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

        {/* the extra blocks. each one only shows if the project has it */}
        {project.parts && <ProjectParts parts={project.parts} />}
        {project.photoBlog && <PhotoBlog blog={project.photoBlog} />}
        {project.videoBlog && <VideoBlog blog={project.videoBlog} />}

      </div>
    </section>
  );
}

export default ProjectDetail;
