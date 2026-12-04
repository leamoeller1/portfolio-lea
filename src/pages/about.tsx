/** About page: short introduction and areas of interest. Background image is set in styles/about.css. */
function About() {
  return (
    <section className="page-section about-page">
      <div className="container narrow-container">

        <p className="eyebrow">ABOUT ME</p>

        <h1 className="page-title">
          A little bit about me.
        </h1>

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

      </div>
    </section>
  );
}

export default About;
