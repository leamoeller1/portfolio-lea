/**
 * MY HOME PAGE. FROM TOP TO BOTTOM IT HAS:
 * 1. THE BIG BANNER (HERO) AT THE TOP
 * 2. A SHORT WELCOME BIT
 * 3. THE STACKED PROJECT BANNERS (FEATURED PROJECTS)
 *
 * THE "VIEW MY WORK" AND "GET IN TOUCH" BUTTONS IN THE HERO ARE ACTUALLY PART OF THE BANNER IMAGE
 * (I DESIGNED THEM IN), SO THEY CAN'T BE CLICKED ON THEIR OWN. TO MAKE THEM WORK I PUT TWO
 * INVISIBLE LINKS ON TOP OF THEM (SEE .HOME-BANNER-ACTION IN STYLES/HOME.CSS).
 */
// LINK = A LINK TO ANOTHER PAGE ON MY SITE, WITHOUT RELOADING EVERYTHING
import { Link } from "react-router-dom";
// IMPORTING AN IMAGE GIVES ME ITS LINK, READY TO PUT IN AN <IMG>
import homeBanner from "../assets/site/home-banner.webp";
// THE LIST OF ALL MY PROJECTS (FROM DATA/PROJECTS/INDEX.TS)
import { projects } from "../data/projects";

function Home() {
  return (
    <div className="home">

      {/* HERO: THE BIG BANNER AT THE TOP */}

      <section className="home-banner" aria-label="Lea Moeller portfolio banner">
        {/* THE ALT TEXT SAYS EVERYTHING THAT'S WRITTEN ON THE BANNER IMAGE, FOR SCREEN READERS */}
        <img
          src={homeBanner}
          alt="Lea Moeller, Interaction and Experience Design. Designing with people in mind."
        />
        {/* THE INVISIBLE LINK SITTING ON TOP OF "VIEW MY WORK" IN THE IMAGE.
            IT HAS NO TEXT, SO ARIA-LABEL TELLS SCREEN READERS WHAT IT IS */}
        <Link
          to="/projects"
          className="home-banner-action home-banner-work"
          aria-label="View my work"
        />
        {/* THE INVISIBLE LINK SITTING ON TOP OF "GET IN TOUCH" */}
        <Link
          to="/contact"
          className="home-banner-action home-banner-contact"
          aria-label="Get in touch"
        />
      </section>


      {/* INTRODUCTION: THE WELCOME TEXT */}

      <section className="intro section">
        {/* INTRO-GRID PUTS THE HEADING ON THE LEFT AND THE TEXT ON THE RIGHT (ON BIG SCREENS) */}
        <div className="container intro-grid">

          <div>
            <p className="eyebrow">WELCOME</p>
            <h2>
              A Work In Progress-
              {/* THE SPAN LETS ME STYLE THE SECOND LINE DIFFERENTLY IN HOME.CSS */}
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


      {/* FEATURED PROJECTS: ONE BIG CLICKABLE BANNER PER PROJECT */}

      <section className="featured section">
        <div className="container">

          <div className="section-heading">
            <p className="eyebrow">SELECTED WORK</p>
            <h2>Featured Projects</h2>
          </div>

          {/* EACH BANNER HAS THE PROJECT TITLE DESIGNED INTO THE IMAGE, SO THE LINK'S
              ARIA-LABEL IS WHAT TELLS SCREEN READERS THE PROJECT NAME.
              PROJECTS.MAP GOES THROUGH EVERY PROJECT AND MAKES ONE BANNER LINK FOR EACH,
              SO IF I ADD A PROJECT IN DATA/PROJECTS IT SHOWS UP HERE BY ITSELF */}
          <div className="featured-banners">
            {projects.map((project) => (
              <Link
                to={`/projects/${project.id}`}
                className="featured-banner"
                key={project.id}
                aria-label={`${project.title}: view project`}
              >
                {/* ALT="" BECAUSE THE LINK'S ARIA-LABEL ALREADY SAYS WHAT IT IS.
                    WIDTH AND HEIGHT TELL THE BROWSER THE SIZE EARLY, SO THE PAGE DOESN'T JUMP AROUND WHILE IMAGES LOAD */}
                <img
                  src={project.banner}
                  alt=""
                  loading="lazy"
                  width={2240}
                  height={1120}
                />
                {/* THE "VIEW PROJECT →" LABEL THAT SHOWS ON HOVER (STYLED IN HOME.CSS) */}
                <span className="featured-banner-cta" aria-hidden="true">
                  View project →
                </span>
              </Link>
            ))}
          </div>

          {/* BUTTON TO THE FULL PROJECTS LIST */}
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
