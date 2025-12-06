import { Link } from "react-router-dom"

export default function NotFound() {
  return (
    <div
      className="empty-state"
      style={{ minHeight: "60vh", display: "flex", flexDirection: "column", justifyContent: "center" }}
    >
      <h1>404 - Page Not Found</h1>
      <p>Sorry, the page you're looking for doesn't exist.</p>
      <Link to="/" className="btn btn-primary" style={{ marginTop: "20px", width: "fit-content" }}>
        Back to Home
      </Link>
    </div>
  )
}
