import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/home";
import About from "./pages/about";
import Projects from "./pages/projects";
import ProjectDetail from "./pages/projectdetail";
import Contact from "./pages/contact";

import "./App.css";

function App() {
  return (
    <div className="site">
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="footer">
        <p>© 2026 Lea Moeller</p>
      </footer>
    </div>
  );
}

export default App;

