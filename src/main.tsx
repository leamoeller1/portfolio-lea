/**
 * This is where my whole site starts!
 * index.html loads this file, and this file puts my React app
 * into the empty <div id="root"> box in index.html.
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// BrowserRouter is what lets the site have different pages (/about, /projects...)
// without actually loading new html files
import { BrowserRouter } from "react-router-dom";
// all my styling. index.css pulls in every other css file
import "./styles/index.css";
// App is the main layout with all the pages (see App.tsx)
import App from "./App";

// find the root box in index.html (the ! means "trust me, it's there")
// and draw the app inside it
createRoot(document.getElementById("root")!).render(
  // StrictMode only does something while I'm working locally:
  // it double checks my components and warns me about problems. visitors never see it
  <StrictMode>
    {/* basename makes the page links work under /portfolio-lea/ on GitHub Pages.
        BASE_URL comes from the "base" setting in vite.config.ts */}
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>
);
