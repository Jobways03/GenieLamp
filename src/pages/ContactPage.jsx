import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const contactInfo = [
  {
    icon: "fa-location-dot",
    label: "Office Address",
    lines: ["43, Shramik Nagar, Vinayak Nagar,", "Hyderabad, Telangana, India – 500047"],
  },
  {
    icon: "fa-envelope",
    label: "Email",
    lines: ["hr@agenielamp.com"],
    link: "mailto:hr@agenielamp.com",
  },
  {
    icon: "fa-clock",
    label: "Business Hours",
    lines: ["Monday – Saturday", "9:00 AM – 7:00 PM"],
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <>
      <Navbar />

      {/* ============ PAGE HEADER ============ */}
      <div className="contact-page-header">
        <div className="container">
          <span
            className="section-badge"
            style={{ background: "rgba(255,255,255,0.15)", color: "#fff" }}
          >
            Get in Touch
          </span>
          <h1>Contact Us</h1>
          <p>
            Have questions, feedback, or need assistance? Our team is here to
            support you.
          </p>
        </div>
      </div>

      {/* ============ CONTACT INFO CARDS ============ */}
      <section className="contact-info-strip">
        <div className="container">
          <div className="row">
            {contactInfo.map((item, i) => (
              <div className="col-md-4 mb-4" key={i}>
                <div className="contact-info-card">
                  <div className="contact-info-icon">
                    <i className={`fa ${item.icon}`}></i>
                  </div>
                  <h5>{item.label}</h5>
                  {item.lines.map((line, j) =>
                    item.link && j === 0 ? (
                      <a href={item.link} key={j} className="contact-info-link">
                        {line}
                      </a>
                    ) : (
                      <p key={j}>{line}</p>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FORM + MAP ============ */}
      <section className="contact-main-section">
        <div className="container">
          <div className="row g-4">
            {/* FORM */}
            <div className="col-lg-6">
              <div className="contact-form-card">
                <h3>Send Us a Message</h3>
                <p className="contact-form-sub">
                  Fill out the form and we'll get back to you shortly.
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-sm-6">
                      <input type="text" placeholder="Full Name" required />
                    </div>
                    <div className="col-sm-6">
                      <input type="email" placeholder="Email Address" required />
                    </div>
                  </div>
                  <input type="tel" placeholder="Phone Number" required />
                  <textarea rows="4" placeholder="Your Message" required></textarea>
                  <button type="submit">
                    Send Message <i className="fa fa-paper-plane"></i>
                  </button>

                  {submitted && (
                    <p className="contact-success">
                      <i className="fa fa-check-circle"></i> Your message has been sent successfully.
                    </p>
                  )}
                </form>
              </div>
            </div>

            {/* MAP */}
            <div className="col-lg-6">
              <div className="contact-map-card">
                <h3>Find Us on Map</h3>
                <div className="contact-map-wrap">
                  <iframe
                    title="Office Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1157.814246811843!2d78.54310874511992!3d17.418913121562706!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9b915155d0e1%3A0xabbfeb0eb4b11a6d!2sGenie%20Lamp%20PVT%20LTD%20Team!5e1!3m2!1sen!2sin!4v1763468956271!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
