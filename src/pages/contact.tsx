/** Contact page: photo banner, then email and LinkedIn links. */
import contactImage from "../assets/site/contact.jpg";
import { site } from "../data/site";

function Contact() {
  return (
    <section className="contact-page">
      <div className="contact-banner">
        <img
          className="contact-banner-image"
          src={contactImage}
          alt="Lea in a phone booth on a city street"
        />
        <div className="contact-banner-shade" aria-hidden="true" />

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

      <div className="container contact-details">
        <div className="contact-item">
          <p className="eyebrow">EMAIL</p>

          <a href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>

        <div className="contact-item">
          <p className="eyebrow">LINKEDIN</p>

          <a href={site.linkedin} target="_blank" rel="noreferrer">
            LinkedIn →
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
