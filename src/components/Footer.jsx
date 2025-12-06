import "../styles/Footer.css"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-section">
            <h4>About CarPortal</h4>
            <p>Your trusted platform to browse, compare, and purchase Indian cars.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/compare">Compare Cars</a>
              </li>
              <li>
                <a href="/admin">Admin</a>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>Email: support@carportal.com</p>
            <p>Phone: +91-XXXXXXXXXX</p>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <p>Facebook | Twitter | Instagram</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            &copy; {currentYear} CarPortal. All rights reserved. | <a href="/privacy">Privacy Policy</a> |{" "}
            <a href="/terms">Terms of Service</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
