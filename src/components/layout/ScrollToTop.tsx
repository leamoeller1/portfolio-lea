import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Jumps back to the top of the page whenever you go to a new page.
 * Without it, if you scroll down on one page and click a link,
 * the next page would open halfway down (React Router keeps the old scroll position).
 */
function ScrollToTop() {
  // the current URL path, like "/about"
  const { pathname } = useLocation();

  // useEffect runs this code after the page draws, and runs it again
  // every time something in the [ ] list changes, so here: every time the page changes
  useEffect(() => {
    window.scrollTo(0, 0); // 0, 0 = all the way left, all the way up
  }, [pathname]);

  // it doesn't show anything on screen, it just does its job in the background
  return null;
}

export default ScrollToTop;
