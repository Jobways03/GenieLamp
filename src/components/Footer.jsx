import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/images/logo.png";

export default function Footer() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* COL 1 — BRAND + FORM */}
          <div className="footer-col footer-col-form">
            <Link to="/" className="footer-logo-link">
              <img src={logo} alt="GenieLamp" className="footer-logo" />
            </Link>
            <p className="footer-tagline">
              Staffing, recruitment, verification & IT solutions for businesses
              of all sizes.
            </p>
            <form onSubmit={handleSubmit} className="footer-form">
              <input type="text" placeholder="Full Name" required />
              <input type="email" placeholder="Email Address" required />
              <textarea rows="3" placeholder="Message" required></textarea>
              <button type="submit">
                Send Message <i className="fa fa-paper-plane"></i>
              </button>
              {submitted && (
                <p className="footer-success">Message Sent Successfully</p>
              )}
            </form>
          </div>

          {/* COL 2 — COMPANY LINKS */}
          <div className="footer-col">
            <h4>Company</h4>
            <Link to="/">Home</Link>
            <Link to="/services">Services</Link>
            <Link to="/about">About</Link>
            <Link to="/news">News</Link>
            <Link to="/industries">Industries</Link>
            <Link to="/contact">Contact</Link>
          </div>

          {/* COL 3 — LEGAL LINKS */}
          <div className="footer-col">
            <h4>Legal</h4>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/refund">Cancellation & Refund</Link>
          </div>

          {/* COL 4 — OFFICE */}
          <div className="footer-col">
            <h4>Our Office</h4>
            <p>
              43, Shramik Nagar, Vinayak Nagar,
              <br />
              Hyderabad, Telangana,
              <br />
              India – 500047
            </p>

            <a href="mailto:hr@agenielamp.com" className="footer-email">
              <i className="fa fa-envelope"></i> hr@agenielamp.com
            </a>

            <div className="footer-social">
              <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
              <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bar">
        <div className="container footer-bar-inner">
          <span>
            &copy; 2026 GenieLamp Private Limited. All rights reserved.
          </span>
          <div className="footer-bar-links">
            <Link to="/terms">Terms</Link>
            <Link to="/privacy">Privacy</Link>
            <Link to="/refund">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
