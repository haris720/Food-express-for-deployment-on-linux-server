import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="empty-state page-empty">
      <span>🧭</span>
      <p>Page not found.</p>
      <Link to="/" className="btn btn-primary">Go home</Link>
    </div>
  );
}
