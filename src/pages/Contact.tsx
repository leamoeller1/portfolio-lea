/**
 * MY CONTACT PAGE: A BIG PHOTO BANNER WITH A "SAY HI" MESSAGE ON TOP,
 * THEN MY EMAIL AND LINKEDIN LINKS UNDERNEATH.
 */
import contactImage from "../assets/site/contact.jpg";
// MY EMAIL AND LINKEDIN COME FROM DATA/SITE.TS (SAME PLACE THE FOOTER GETS THEM)
import { site } from "../data/site";

function Contact() {
  return (
    <section className="contact-page">
      {/* THE PHOTO BANNER */}
      <div className="contact-banner">
        <img
          className="contact-banner-image"
          src={contactImage}
          alt="Lea in a phone booth on a city street"
        />
        {/* A DARK SEE THROUGH LAYER OVER THE PHOTO SO THE WHITE TEXT ON TOP IS EASY TO READ.
            ARIA-HIDDEN BECAUSE IT'S ONLY DECORATION */}
        <div className="contact-banner-shade" aria-hidden="true" />

        {/* THE TEXT THAT SITS ON TOP OF THE PHOTO */}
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

      {/* THE TWO CONTACT LINKS UNDER THE BANNER */}
      <div className="container contact-details">
        <div className="contact-item">
          <p className="eyebrow">EMAIL</p>

          {/* MAILTO: OPENS THE VISITOR'S EMAIL APP WITH MY ADDRESS FILLED IN */}
          <a href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>

        <div className="contact-item">
          <p className="eyebrow">LINKEDIN</p>

          {/* OPENS LINKEDIN IN A NEW TAB */}
          <a href={site.linkedin} target="_blank" rel="noreferrer">
            LinkedIn →
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
