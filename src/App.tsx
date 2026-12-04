/**
 * THE MAIN LAYOUT OF MY SITE AND THE LIST OF ALL THE PAGES.
 * EVERY PAGE SHARES THE SAME NAVBAR AT THE TOP AND FOOTER AT THE BOTTOM,
 * ONLY THE BIT IN THE MIDDLE CHANGES DEPENDING ON THE URL (SEE THE <ROUTES> LIST BELOW).
 */
import { Routes, Route, useLocation } from "react-router-dom";

// THE BITS THAT ARE ON EVERY PAGE
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/layout/ScrollToTop";

// THE PAGES THEMSELVES (EACH ONE IS A FILE IN THE PAGES FOLDER)
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  // PATHNAME = THE PART OF THE URL AFTER THE DOMAIN, LIKE "/ABOUT" OR "/PROJECTS/DORA"
  const { pathname } = useLocation();

  // AM I ON THE PROJECTS LIST OR ON ONE OF THE PROJECT PAGES?
  // IF YES, I HIDE THE FADED BACKGROUND PHOTO (SEE .SITE-PROJECTS IN STYLES/BASE.CSS)
  const isProjectPage = pathname === "/projects" || pathname.startsWith("/projects/");

  return (
    // THE OUTER BOX OF THE WHOLE SITE. ON PROJECT PAGES IT ALSO GETS THE
    // EXTRA CLASS "SITE-PROJECTS" SO THE CSS KNOWS TO HIDE THE BACKGROUND PHOTO
    <div className={`site${isProjectPage ? " site-projects" : ""}`}>
      {/* JUMPS BACK TO THE TOP OF THE PAGE WHENEVER I GO TO A NEW PAGE */}
      <ScrollToTop />
      <Navbar />

      {/* KEY={PATHNAME} MAKES REACT REDRAW THIS BOX ON EVERY PAGE CHANGE,
          WHICH REPLAYS THE FADE IN ANIMATION (PAGE-FADE IN STYLES/ANIMATIONS.CSS) */}
      <main key={pathname} className="page-fade">
        {/* THE LIST OF PAGES: "IF THE URL IS THIS, SHOW THAT PAGE" */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          {/* :ID IS A PLACEHOLDER, SO /PROJECTS/DORA, /PROJECTS/EASYPIX ETC. ALL USE
              THE SAME PROJECTDETAIL PAGE, WHICH THEN LOOKS UP THE RIGHT PROJECT */}
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/contact" element={<Contact />} />
          {/* * = ANYTHING ELSE. IF SOMEONE TYPES A URL THAT DOESN'T EXIST THEY GET THE 404 PAGE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
