/**
 * THE PAGE FOR ONE PROJECT (/PROJECTS/:ID). ONE PAGE LAYOUT WORKS FOR ALL MY PROJECTS:
 * IT LOOKS UP THE PROJECT BY THE ID IN THE URL, THEN SHOWS:
 *   1. TITLE (+ STATUS TAG)
 *   2. A VIDEO OR PHOTO GALLERY, IF THE PROJECT HAS ONE
 *   3. "ABOUT THE PROJECT": DESCRIPTION, TAGS AND DOCUMENT LINKS
 *   4. ANY EXTRA CONTENT BLOCKS THE PROJECT HAS: PARTS, PHOTO BLOG, VIDEO BLOG
 * EACH BLOCK IS ITS OWN COMPONENT IN COMPONENTS/PROJECT/.
 * A BLOCK ONLY SHOWS UP IF THE PROJECT'S DATA FILE ACTUALLY HAS IT,
 * SO EVERY PROJECT PAGE CAN LOOK A BIT DIFFERENT.
 */
// USEPARAMS READS THE CHANGING BITS OF THE URL, HERE THE :ID
import { Link, useParams } from "react-router-dom";
import { findProject } from "../data/projects";
import ProjectGallery from "../components/project/ProjectGallery";
import ProjectParts from "../components/project/ProjectParts";
import PhotoBlog from "../components/project/PhotoBlog";
import VideoBlog from "../components/project/VideoBlog";
import StatusTag from "../components/ui/StatusTag";

function ProjectDetail() {
  // GET THE ID OUT OF THE URL, SO FOR /PROJECTS/2 THE ID IS "2"
  const { id } = useParams();
  // FIND THE PROJECT WITH THAT ID IN MY PROJECT LIST (DATA/PROJECTS/INDEX.TS)
  const project = findProject(id);

  // IF THERE'S NO PROJECT WITH THAT ID (LIKE A TYPO IN THE URL),
  // SHOW A "NOT FOUND" MESSAGE INSTEAD AND STOP HERE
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

        {/* BACK LINK AT THE TOP */}
        <Link to="/projects" className="back-link">
          ← Back to projects
        </Link>

        <p className="eyebrow">PROJECT {project.number}</p>

        {/* THE TITLE, PLUS THE LITTLE STATUS PILL IF THE PROJECT HAS ONE */}
        <h1 className="page-title">
          {project.title}
          {project.status && <StatusTag label={project.status} />}
        </h1>

        {/* THE VIDEO, ONLY IF THE PROJECT HAS ONE.
            CONTROLS = SHOW PLAY/PAUSE ETC, PLAYSINLINE = DON'T FORCE FULLSCREEN ON IPHONES,
            PRELOAD="METADATA" = ONLY LOAD THE LENGTH AND FIRST FRAME UNTIL SOMEONE PRESSES PLAY (SAVES DATA) */}
        {project.video && (
          <video
            className="project-detail-video"
            controls
            playsInline
            preload="metadata"
            aria-label={`${project.title} project video`}
          >
            <source src={project.video} type="video/mp4" />
            {/* THIS TEXT ONLY SHOWS IN REALLY OLD BROWSERS THAT CAN'T PLAY VIDEO */}
            Your browser does not support embedded videos.
          </video>
        )}

        {/* THE PHOTO GRID, ONLY IF THE PROJECT HAS ONE */}
        {project.gallery && <ProjectGallery photos={project.gallery} />}

        {/* "ABOUT THE PROJECT": LABEL ON THE LEFT, DESCRIPTION, TAGS AND PDFS ON THE RIGHT */}
        <div className="project-detail-content">
          <div>
            <p className="eyebrow">ABOUT THE PROJECT</p>
          </div>

          <div>
            <p>{project.description}</p>

            {/* ONE LITTLE TAG FOR EACH SKILL OR TOOL */}
            <div className="detail-tags">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            {/* THE PDF LINKS, THEY OPEN IN A NEW TAB. THE ↗ ARROW IS JUST DECORATION SO IT'S HIDDEN FROM SCREEN READERS */}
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

        {/* THE EXTRA BLOCKS. EACH ONE ONLY SHOWS IF THE PROJECT HAS IT */}
        {project.parts && <ProjectParts parts={project.parts} />}
        {project.photoBlog && <PhotoBlog blog={project.photoBlog} />}
        {project.videoBlog && <VideoBlog blog={project.videoBlog} />}

      </div>
    </section>
  );
}

export default ProjectDetail;
