/**
 * Home page: hero banner, short welcome, and the stacked project banners (Featured Projects).
 * The hero's "View My Work" / "Get In Touch" buttons are drawn into the banner image,
 * so two invisible links are positioned over them (see .home-banner-action in styles/home.css).
 */
import { Link } from "react-router-dom";
import homeBanner from "../assets/site/home-banner.webp";
import { projects } from "../data/projects";

function Home() {
  return (
    <div className="home">

      {/* HERO */}

      <section className="home-banner" aria-label="Lea Moeller portfolio banner">
        <img
          src={homeBanner}
          alt="Lea Moeller, Interaction and Experience Design. Designing with people in mind."
        />
        <Link
          to="/projects"
          className="home-banner-action home-banner-work"
          aria-label="View my work"
        />
        <Link
          to="/contact"
          className="home-banner-action home-banner-contact"
          aria-label="Get in touch"
        />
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

          {/* Each banner has its title designed into the image, so the link's
              aria-label gives screen readers the project name. */}
          <div className="featured-banners">
            {projects.map((project) => (
              <Link
                to={`/projects/${project.id}`}
                className="featured-banner"
                key={project.id}
                aria-label={`${project.title}: view project`}
              >
                <img
                  src={project.banner}
                  alt=""
                  loading="lazy"
                  width={2240}
                  height={1120}
                />
                <span className="featured-banner-cta" aria-hidden="true">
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
