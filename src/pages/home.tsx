import { Link } from "react-router-dom";
import portraitgradImage from "../portraitgrad.jpg";
import { projects } from "../data/projects";

function Home() {
  return (
    <div className="home">

      {/* HERO */}

      <section className="hero">
        <div className="container hero-grid">

          <div className="hero-text">
            <p className="eyebrow">HELLO, I'M</p>

            <h1>
              Lea Moeller
              <span>MSc Candidate for UIUX Design.</span>
            </h1>

            <p className="hero-description">
            Psychology brain. Designer in progress.
            </p>

            <div className="hero-buttons">
              <Link to="/projects" className="button button-dark">
                View My Work
              </Link>

              <Link to="/contact" className="button button-outline">
                Get In Touch
              </Link>
            </div>
          </div>

          <div className="hero-image">
            <img
              src={portraitgradImage}
              alt="Lea Moeller"
            />
          </div>

        </div>
      </section>


      {/* INTRODUCTION */}

      <section className="intro section">
        <div className="container intro-grid">

          <div>
            <p className="eyebrow">WELCOME</p>
            <h2>
              A Work In Progress-
              <span>Much Like The Designer.</span>
            </h2>
          </div>

          <div>
            <p>
              I'm an MSc candidate for Design with an interest in the
              intersection of design, technology, and human interaction.
            </p>

            <Link to="/about" className="text-link">
              More about me →
            </Link>
          </div>

        </div>
      </section>


      {/* FEATURED PROJECTS */}

      <section className="featured section">
        <div className="container">

          <div className="section-heading">
            <p className="eyebrow">SELECTED WORK</p>
            <h2>Featured Projects</h2>
          </div>

          <div className="project-grid">
            {projects.slice(0, 3).map((project) => (
              <Link
                to={`/projects/${project.id}`}
                className="project-card"
                key={project.id}
              >
                <div className="project-number">
                  {project.number}
                </div>

                <h3>{project.title}</h3>

                <p>{project.shortDescription}</p>

                <span className="project-link">
                  View project →
                </span>
              </Link>
            ))}
          </div>

          <div className="center-button">
            <Link to="/projects" className="button button-dark">
              View All Projects
            </Link>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Home;
