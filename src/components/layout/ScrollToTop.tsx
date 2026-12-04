import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * JUMPS BACK TO THE TOP OF THE PAGE WHENEVER YOU GO TO A NEW PAGE.
 * WITHOUT IT, IF YOU SCROLL DOWN ON ONE PAGE AND CLICK A LINK,
 * THE NEXT PAGE WOULD OPEN HALFWAY DOWN (REACT ROUTER KEEPS THE OLD SCROLL POSITION).
 */
function ScrollToTop() {
  // THE CURRENT URL PATH, LIKE "/ABOUT"
  const { pathname } = useLocation();

  // USEEFFECT RUNS THIS CODE AFTER THE PAGE DRAWS, AND RUNS IT AGAIN
  // EVERY TIME SOMETHING IN THE [ ] LIST CHANGES, SO HERE: EVERY TIME THE PAGE CHANGES
  useEffect(() => {
    window.scrollTo(0, 0); // 0, 0 = ALL THE WAY LEFT, ALL THE WAY UP
  }, [pathname]);

  // IT DOESN'T SHOW ANYTHING ON SCREEN, IT JUST DOES ITS JOB IN THE BACKGROUND
  return null;
}

export default ScrollToTop;
