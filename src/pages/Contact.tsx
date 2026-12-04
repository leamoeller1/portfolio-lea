/**
 * My Contact page: a big photo banner with a "say hi" message on top,
 * then my email and LinkedIn links underneath.
 */
import contactImage from "../assets/site/contact.jpg";
// my email and LinkedIn come from data/site.ts (same place the footer gets them)
import { site } from "../data/site";

function Contact() {
  return (
    <section className="contact-page">
      {/* the photo banner */}
      <div className="contact-banner">
        <img
          className="contact-banner-image"
          src={contactImage}
          alt="Lea in a phone booth on a city street"
        />
        {/* a dark see through layer over the photo so the white text on top is easy to read.
            aria-hidden because it's only decoration */}
        <div className="contact-banner-shade" aria-hidden="true" />

        {/* the text that sits on top of the photo */}
        <div className="container contact-banner-content">
          <div className="contact-banner-copy">
            <p className="eyebrow">GET IN TOUCH</p>

            <h1 className="page-title">
              You've made it this far. Say hi.
            </h1>

            <p className="contact-introduction">
              For any questions at all, you can reach me through
              either of the links below.
            </p>
          </div>
        </div>
      </div>

      {/* the two contact links under the banner */}
      <div className="container contact-details">
        <div className="contact-item">
          <p className="eyebrow">EMAIL</p>

          {/* mailto: opens the visitor's email app with my address filled in */}
          <a href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>

        <div className="contact-item">
          <p className="eyebrow">LINKEDIN</p>

          {/* opens LinkedIn in a new tab */}
          <a href={site.linkedin} target="_blank" rel="noreferrer">
            LinkedIn →
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
