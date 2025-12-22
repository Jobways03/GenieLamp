import { useState } from "react";

export default function Footer() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
  };

  return (
    <footer className="footer">
      <div className="footer-inner">
        {/* LEFT: CONTACT FORM */}
        <div className="footer-column footer-contact">
          <h2>Contact Us</h2>

          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Email Address" required />
            <textarea rows="4" placeholder="Message" required></textarea>

            <button type="submit">Send Message</button>

            {submitted && (
              <p className="success">✓ Message Sent Successfully</p>
            )}
          </form>
        </div>

        {/* LINKS */}
        <div className="footer-column footer-links">
          <h3>Company</h3>
          <a href="#">Home</a>
          <a href="#">Services</a>
          <a href="#">About</a>
          <a href="#">News</a>
          <a href="#">FAQ's</a>
          <a href="#">Contact</a>
        </div>

        {/* CONTACT INFO */}
        <div className="footer-column footer-info">
          <h3>Our Offices</h3>

          {/* Office 1 */}
          <div className="office-block">
            <h4>Office – 1</h4>
            <p>
              Unit No: 7-140/1,
              <br />
              E 5, Nagendra Nagar,
              <br />
              Scientist Colony, Habsiguda,
              <br />
              Hyderabad – 500007
            </p>
          </div>

          {/* Office 2 */}
          <div className="office-block">
            <h4>Office – 2</h4>
            <p>
              43, Shramik Nagar,
              <br />
              Vinayak Nagar,
              <br />
              Hyderabad, Telangana,
              <br />
              India – 500047
            </p>
          </div>

          <p className="phone">📞 +91 96525 97929</p>

          <a href="mailto:hr@agenielamp.com" className="email">
            ✉️ hr@agenielamp.com
          </a>
        </div>
      </div>

      <p className="footer-bottom">© 2020. All Rights Reserved.</p>
    </footer>
  );
}
