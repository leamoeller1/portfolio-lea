/**
 * The main layout of my site and the list of all the pages.
 * Every page shares the same navbar at the top and footer at the bottom,
 * only the bit in the middle changes depending on the URL (see the <Routes> list below).
 */
import { Routes, Route, useLocation } from "react-router-dom";

// the bits that are on every page
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/layout/ScrollToTop";

// the pages themselves (each one is a file in the pages folder)
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  // pathname = the part of the URL after the domain, like "/about" or "/projects/dora"
  const { pathname } = useLocation();

  // am I on the projects list or on one of the project pages?
  // if yes, I hide the faded background photo (see .site-projects in styles/base.css)
  const isProjectPage = pathname === "/projects" || pathname.startsWith("/projects/");

  return (
    // the outer box of the whole site. on project pages it also gets the
    // extra class "site-projects" so the css knows to hide the background photo
    <div className={`site${isProjectPage ? " site-projects" : ""}`}>
      {/* jumps back to the top of the page whenever I go to a new page */}
      <ScrollToTop />
      <Navbar />

      {/* key={pathname} makes React redraw this box on every page change,
          which replays the fade in animation (page-fade in styles/animations.css) */}
      <main key={pathname} className="page-fade">
        {/* the list of pages: "if the URL is this, show that page" */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          {/* :id is a placeholder, so /projects/dora, /projects/easypix etc. all use
              the same ProjectDetail page, which then looks up the right project */}
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/contact" element={<Contact />} />
          {/* * = anything else. if someone types a URL that doesn't exist they get the 404 page */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
