/**
 * THE NAVBAR AT THE TOP OF EVERY PAGE: MY NAME ON THE LEFT, THE PAGE LINKS ON THE RIGHT.
 */
// LINK AND NAVLINK ARE LIKE NORMAL <A> LINKS, BUT THEY CHANGE THE PAGE
// WITHOUT RELOADING THE WHOLE SITE (SO IT FEELS QUICK)
import { Link, NavLink } from "react-router-dom";
import { site } from "../../data/site";

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-container">

        {/* MY NAME, WHICH ALSO TAKES YOU BACK TO THE HOME PAGE */}
        <Link to="/" className="nav-logo">
          {site.name}
        </Link>

        {/* NAVLINK KNOWS WHICH PAGE YOU'RE ON AND ADDS ARIA-CURRENT="PAGE" TO THAT LINK,
            AND MY CSS (NAVBAR.CSS) USES THAT TO UNDERLINE IT.
            "END" ON HOME MEANS IT ONLY COUNTS AS ACTIVE ON EXACTLY "/",
            OTHERWISE IT WOULD BE UNDERLINED ON EVERY PAGE SINCE EVERY URL STARTS WITH / */}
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
