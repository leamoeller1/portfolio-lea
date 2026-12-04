/**
 * The navbar at the top of every page: my name on the left, the page links on the right.
 */
// Link and NavLink are like normal <a> links, but they change the page
// without reloading the whole site (so it feels quick)
import { Link, NavLink } from "react-router-dom";
import { site } from "../../data/site";

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-container">

        {/* my name, which also takes you back to the home page */}
        <Link to="/" className="nav-logo">
          {site.name}
        </Link>

        {/* NavLink knows which page you're on and adds aria-current="page" to that link,
            and my css (navbar.css) uses that to underline it.
            "end" on Home means it only counts as active on exactly "/",
            otherwise it would be underlined on every page since every URL starts with / */}
        <nav className="nav-links" aria-label="Main">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;
