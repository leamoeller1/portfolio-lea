/** Shown for any URL that doesn't match a page. */
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="page-section">
      <div className="container narrow-container">
        <p className="eyebrow">404</p>
        <h1 className="page-title">This page doesn't exist.</h1>
        <Link to="/" className="text-link">
          ← Back to home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
