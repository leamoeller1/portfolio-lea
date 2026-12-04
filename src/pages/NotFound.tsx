/**
 * The 404 page. It shows up when someone goes to a URL that doesn't exist on my site
 * (it's the path="*" route at the bottom of the list in App.tsx).
 */
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="page-section">
      <div className="container narrow-container">
        <p className="eyebrow">404</p>
        <h1 className="page-title">This page doesn't exist.</h1>
        {/* a way back so people aren't stuck */}
        <Link to="/" className="text-link">
          ← Back to home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
