function Contact() {
  return (
    <section className="contact-page">
      <div className="container narrow-container">

        <p className="eyebrow">GET IN TOUCH</p>

        <h1 className="page-title">
          You've made it this far. Say hi.
        </h1>

        <p className="contact-introduction">
          for any questions at all, you can reach me through
          either of the following links below.
        </p>

        <div className="contact-details">

          <div className="contact-item">
            <p className="eyebrow">EMAIL</p>

            <a href="mailto:26314045@studentmail.ul.ie">
              26314045@studentmail.ul.ie
            </a>
          </div>

          <div className="contact-item">
            <p className="eyebrow">LINKEDIN</p>

            <a href="https://www.linkedin.com/in/lea-moeller-17726a2b2/" target="_blank" rel="noreferrer">
              LinkedIn →
            </a>
          </div>


        </div>

      </div>
    </section>
  );
}

export default Contact;
