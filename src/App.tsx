/**
 * App layout and routes. Every page shares the navbar and footer;
 * the part in between changes with the URL (see the <Routes> list).
 */
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/layout/ScrollToTop";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  const { pathname } = useLocation();

  // Project pages hide the faded background photo (see .site-projects in styles/base.css)
  const isProjectPage = pathname === "/projects" || pathname.startsWith("/projects/");

  return (
    <div className={`site${isProjectPage ? " site-projects" : ""}`}>
      <ScrollToTop />
      <Navbar />

      {/* key={pathname} replays the fade-in animation on every page change */}
      <main key={pathname} className="page-fade">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
