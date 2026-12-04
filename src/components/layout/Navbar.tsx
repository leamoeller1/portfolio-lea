/** Site header: name on the left, page links on the right. */
import { Link, NavLink } from "react-router-dom";
import { site } from "../../data/site";

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-container">

        <Link to="/" className="nav-logo">
          {site.name}
        </Link>

        {/* NavLink adds aria-current="page" to the active link, which the CSS underlines */}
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
