/**
 * My home page. From top to bottom it has:
 * 1. the big banner (hero) at the top
 * 2. a short welcome bit
 * 3. the stacked project banners (Featured Projects)
 *
 * The "View My Work" and "Get In Touch" buttons in the hero are actually part of the banner image
 * (I designed them in), so they can't be clicked on their own. To make them work I put two
 * invisible links on top of them (see .home-banner-action in styles/home.css).
 */
// Link = a link to another page on my site, without reloading everything
import { Link } from "react-router-dom";
// importing an image gives me its link, ready to put in an <img>
import homeBanner from "../assets/site/home-banner.webp";
// the list of all my projects (from data/projects/index.ts)
import { projects } from "../data/projects";

function Home() {
  return (
    <div className="home">

      {/* hero: the big banner at the top */}

      <section className="home-banner" aria-label="Lea Moeller portfolio banner">
        {/* the alt text says everything that's written on the banner image, for screen readers */}
        <img
          src={homeBanner}
          alt="Lea Moeller, Interaction and Experience Design. Designing with people in mind."
        />
        {/* the invisible link sitting on top of "View My Work" in the image.
            it has no text, so aria-label tells screen readers what it is */}
        <Link
          to="/projects"
          className="home-banner-action home-banner-work"
          aria-label="View my work"
        />
        {/* the invisible link sitting on top of "Get In Touch" */}
        <Link
          to="/contact"
          className="home-banner-action home-banner-contact"
          aria-label="Get in touch"
        />
      </section>


      {/* introduction: the welcome text */}

      <section className="intro section">
        {/* intro-grid puts the heading on the left and the text on the right (on big screens) */}
        <div className="container intro-grid">

          <div>
            <p className="eyebrow">WELCOME</p>
            <h2>
              A Work In Progress-
              {/* the span lets me style the second line differently in home.css */}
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


      {/* featured projects: one big clickable banner per project */}

      <section className="featured section">
        <div className="container">

          <div className="section-heading">
            <p className="eyebrow">SELECTED WORK</p>
            <h2>Featured Projects</h2>
          </div>

          {/* Each banner has the project title designed into the image, so the link's
              aria-label is what tells screen readers the project name.
              projects.map goes through every project and makes one banner link for each,
              so if I add a project in data/projects it shows up here by itself */}
          <div className="featured-banners">
            {projects.map((project) => (
              <Link
                to={`/projects/${project.id}`}
                className="featured-banner"
                key={project.id}
                aria-label={`${project.title}: view project`}
              >
                {/* alt="" because the link's aria-label already says what it is.
                    width and height tell the browser the size early, so the page doesn't jump around while images load */}
                <img
                  src={project.banner}
                  alt=""
                  loading="lazy"
                  width={2240}
                  height={1120}
                />
                {/* the "View project →" label that shows on hover (styled in home.css) */}
                <span className="featured-banner-cta" aria-hidden="true">
                  View project →
                </span>
              </Link>
            ))}
          </div>

          {/* button to the full projects list */}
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
