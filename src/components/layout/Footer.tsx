/** Site footer: copyright line plus email and LinkedIn icon links. */
import { FiMail, FiLinkedin } from "react-icons/fi";
import { site } from "../../data/site";

function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 {site.name}</p>
      <div className="footer-icons">
        <a href={`mailto:${site.email}`} aria-label={`Email ${site.name}`} className="footer-icon">
          <FiMail size={16} />
        </a>
        <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="footer-icon">
          <FiLinkedin size={16} />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
