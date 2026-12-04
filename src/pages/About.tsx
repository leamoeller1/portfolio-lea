/**
 * My About page: a short intro about me, my areas of interest, my experience,
 * and a button to download my resume.
 * The background image is set in styles/about.css, not here.
 */
// ?url gives me the link to my resume PDF so the download button can point to it
import resumePdf from "../assets/site/Lea_Moeller_Resume.pdf?url";

/**
 * Short summaries of my work and project experience, shown in the Experience section.
 * Each { } is one job or experience. To add one, copy a block and change the text.
 * title = the bold heading, meta = the small grey line (where + when), text = the description.
 * They show up on the page in this same order.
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
      "Mediated conflicts between teens and worked with young people from diverse backgrounds, alongside staff, to create personalised strategies for success.",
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

// the page itself
function About() {
  return (
    <section className="page-section about-page">
      <div className="container narrow-container">

        <p className="eyebrow">ABOUT ME</p>

        <h1 className="page-title">
          A little bit about me.
        </h1>

        {/* my intro paragraphs */}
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

        {/* areas of interest, shown as little pills (styled in about.css) */}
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

        {/* experience: draws one block for every item in the experience list at the top of this file */}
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

          {/* the resume button. "download" makes the browser save the file
              (with this file name) instead of just opening it */}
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
