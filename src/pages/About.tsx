/**
 * MY ABOUT PAGE: A SHORT INTRO ABOUT ME, MY AREAS OF INTEREST, MY EXPERIENCE,
 * AND A BUTTON TO DOWNLOAD MY RESUME.
 * THE BACKGROUND IMAGE IS SET IN STYLES/ABOUT.CSS, NOT HERE.
 */
// ?URL GIVES ME THE LINK TO MY RESUME PDF SO THE DOWNLOAD BUTTON CAN POINT TO IT
import resumePdf from "../assets/site/Lea_Moeller_Resume.pdf?url";

/**
 * SHORT SUMMARIES OF MY WORK AND PROJECT EXPERIENCE, SHOWN IN THE EXPERIENCE SECTION.
 * EACH { } IS ONE JOB OR EXPERIENCE. TO ADD ONE, COPY A BLOCK AND CHANGE THE TEXT.
 * TITLE = THE BOLD HEADING, META = THE SMALL GRAY LINE (WHERE + WHEN), TEXT = THE DESCRIPTION.
 * THEY SHOW UP ON THE PAGE IN THIS SAME ORDER.
 */
const experience = [
  {
    title: "Design projects",
    meta: "MSc Interaction and Experience Design, University of Limerick",
    text:
      "Built this portfolio site in React and TypeScript, co-created the Easypix promotional film, and I'm currently designing DORA (a shared dish-dryer app) and Mind Museum (a VR study tool for psychology students).",
  },
  {
    title: "Youth Resource Center Intern",
    meta: "Bergen County Division of Family Guidance · Summer 2024",
    text:
      "Mediated conflicts between teens and worked with young people from diverse backgrounds, alongside staff, to create personalized strategies for success.",
  },
  {
    title: "Division I Swimming & Diving Student-Athlete",
    meta: "Seton Hall University",
    text:
      "Four-time Big East All-Academic Team honoree while competing in Division I swimming and diving, balancing 20+ hours of weekly training with a full course load.",
  },
  {
    title: "Lifeguard and Swimming Coach",
    meta: "Seton Hall Recreation Center · Olympia Fields Country Club",
    text:
      "Kept swimmers safe and coached young swimmers, building responsibility, clear communication and patience.",
  },
];

// THE PAGE ITSELF
function About() {
  return (
    <section className="page-section about-page">
      <div className="container narrow-container">

        <p className="eyebrow">ABOUT ME</p>

        <h1 className="page-title">
          A little bit about me.
        </h1>

        {/* MY INTRO PARAGRAPHS */}
        <div className="about-text">

          <p>
            I'm Lea, and I'm currently doing my MSc in Interaction
            and Experience Design. I'm really interested in how people
            interact with technology and how design can make those experiences 
            better.
          </p>

          <p>
            I come from a psychology background, so I'm especially interested 
            in understanding how people think, what they need, and how that can 
            shape the way we design for them.
          </p>

          <p>
            Right now, I'm building my skills across UX/UI design, user research, 
            coding and physical computing, and getting to experiment with lots of 
            different ways of designing and making things.
          </p>

        </div>

        {/* AREAS OF INTEREST, SHOWN AS LITTLE PILLS (STYLED IN ABOUT.CSS) */}
        <div className="skills-section">
          <p className="eyebrow">AREAS OF INTEREST</p>

          <div className="skills">
            <span>UX Design</span>
            <span>Interaction Design</span>
            <span>Web Development</span>
            <span>Physical Computing</span>
            <span>Psychology</span>
            <span>HCI</span>
          </div>
        </div>

        {/* EXPERIENCE: DRAWS ONE BLOCK FOR EVERY ITEM IN THE EXPERIENCE LIST AT THE TOP OF THIS FILE */}
        <div className="experience-section">
          <p className="eyebrow">EXPERIENCE</p>

          <div className="experience-list">
            {experience.map((item) => (
              <article className="experience-item" key={item.title}>
                <h3>{item.title}</h3>
                <p className="experience-meta">{item.meta}</p>
                <p>{item.text}</p>
              </article>
            ))}
          </div>

          {/* THE RESUME BUTTON. "DOWNLOAD" MAKES THE BROWSER SAVE THE FILE
              (WITH THIS FILE NAME) INSTEAD OF JUST OPENING IT */}
          <a
            className="button button-dark resume-button"
            href={resumePdf}
            download="Lea_Moeller_Resume.pdf"
          >
            Download full resume
          </a>
        </div>

      </div>
    </section>
  );
}

export default About;
