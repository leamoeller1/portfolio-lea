/**
 * The footer at the bottom of every page:
 * the copyright line on one side and little email + LinkedIn icons on the other.
 */
// ready made icons from the react-icons package (Fi = the "Feather icons" set)
import { FiMail, FiLinkedin } from "react-icons/fi";
// my name, email and LinkedIn link live in data/site.ts so I only have to change them in one place
import { site } from "../../data/site";

function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 {site.name}</p>
      <div className="footer-icons">
        {/* mailto: opens the visitor's email app with my address already filled in.
            aria-label is what screen readers read out, since the icon has no text */}
        <a href={`mailto:${site.email}`} aria-label={`Email ${site.name}`} className="footer-icon">
          <FiMail size={16} />
        </a>
        {/* target="_blank" opens LinkedIn in a new tab so people don't leave my site.
            rel="noreferrer" is a safety thing that always goes with _blank */}
        <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="footer-icon">
          <FiLinkedin size={16} />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
