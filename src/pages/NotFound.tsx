/**
 * THE 404 PAGE. IT SHOWS UP WHEN SOMEONE GOES TO A URL THAT DOESN'T EXIST ON MY SITE
 * (IT'S THE PATH="*" ROUTE AT THE BOTTOM OF THE LIST IN APP.TSX).
 */
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="page-section">
      <div className="container narrow-container">
        <p className="eyebrow">404</p>
        <h1 className="page-title">This page doesn't exist.</h1>
        {/* A WAY BACK SO PEOPLE AREN'T STUCK */}
        <Link to="/" className="text-link">
          ← Back to home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
