/**
 * THE FOOTER AT THE BOTTOM OF EVERY PAGE:
 * THE COPYRIGHT LINE ON ONE SIDE AND LITTLE EMAIL + LINKEDIN ICONS ON THE OTHER.
 */
// READY MADE ICONS FROM THE REACT-ICONS PACKAGE (FI = THE "FEATHER ICONS" SET)
import { FiMail, FiLinkedin } from "react-icons/fi";
// MY NAME, EMAIL AND LINKEDIN LINK LIVE IN DATA/SITE.TS SO I ONLY HAVE TO CHANGE THEM IN ONE PLACE
import { site } from "../../data/site";

function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 {site.name}</p>
      <div className="footer-icons">
        {/* MAILTO: OPENS THE VISITOR'S EMAIL APP WITH MY ADDRESS ALREADY FILLED IN.
            ARIA-LABEL IS WHAT SCREEN READERS READ OUT, SINCE THE ICON HAS NO TEXT */}
        <a href={`mailto:${site.email}`} aria-label={`Email ${site.name}`} className="footer-icon">
          <FiMail size={16} />
        </a>
        {/* TARGET="_BLANK" OPENS LINKEDIN IN A NEW TAB SO PEOPLE DON'T LEAVE MY SITE.
            REL="NOREFERRER" IS A SAFETY THING THAT ALWAYS GOES WITH _BLANK */}
        <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="footer-icon">
          <FiLinkedin size={16} />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
