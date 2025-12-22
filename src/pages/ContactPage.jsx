import { useState } from "react";
import Navbar from "../components/Navbar";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  return (
    <>
      <Navbar />

      {/* ================= PAGE HEADER ================= */}
      <div
        className="container-fluid"
        style={{
          background: "linear-gradient(90deg, #2563eb, #1d4ed8)",
          padding: "70px 0",
          color: "#fff",
          textAlign: "center",
          marginBottom: "48px",
        }}
      >
        <h1 className="fw-bold">Contact Us</h1>
        <p style={{ maxWidth: "720px", margin: "12px auto", fontSize: "15px" }}>
          Have questions, feedback, or need assistance? Our team is here to
          support you.
        </p>
      </div>

      {/* ================= CONTACT SECTION ================= */}
      <div className="container mb-5">
        <div className="row g-5">
          {/* ================= FORM ================= */}
          <div className="col-md-6">
            <h3 className="mb-4 fw-bold">Send Us a Message</h3>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                className="form-control mb-3"
                placeholder="Full Name"
                required
              />

              <input
                type="email"
                className="form-control mb-3"
                placeholder="Email Address"
                required
              />

              <input
                type="tel"
                className="form-control mb-3"
                placeholder="Phone Number"
                required
              />

              <textarea
                className="form-control mb-3"
                placeholder="Your Message"
                rows="5"
                required
              />

              <button className="btn btn-primary px-4 py-2" type="submit">
                Submit Message
              </button>

              {submitted && (
                <p className="mt-3 text-success fw-semibold">
                  ✓ Your message has been sent successfully.
                </p>
              )}
            </form>
          </div>

          {/* ================= CONTACT DETAILS ================= */}
          <div className="col-md-6">
            <h3 className="mb-4 fw-bold">Our Contact Details</h3>

            {/* Office 1 */}
            <div className="mb-4">
              <h6 className="fw-bold">📍 Office – 1</h6>
              <p className="mb-0">
                Unit No: 7-140/1,
             
                E 5, Nagendra Nagar,
               
                Scientist Colony, Habsiguda,
                <br />
                Hyderabad – 500007
              </p>
            </div>

            {/* Office 2 */}
            <div className="mb-4">
              <h6 className="fw-bold">📍 Office – 2</h6>
              <p className="mb-0">
                43, Shramik Nagar,
             
                Vinayak Nagar,
              
                Hyderabad, Telangana,
                <br />
                India – 500047
              </p>
            </div>

            <div className="mb-3">
              <h6 className="fw-bold">📞 Phone</h6>
              <p>+91 96525 97929</p>
            </div>

            <div className="mb-3">
              <h6 className="fw-bold">📧 Email</h6>
              <p>
                <a href="mailto:hr@agenielamp.com">hr@agenielamp.com</a>
              </p>
            </div>

            <div className="mb-3">
              <h6 className="fw-bold">🕒 Business Hours</h6>
              <p className="mb-0">
                Monday – Saturday
                <br />
                9:00 AM – 7:00 PM
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MAP ================= */}
      <div className="container mb-5">
        <h3 className="text-center mb-4 fw-bold">Find Us on Map</h3>

        <div
          style={{
            borderRadius: "12px",
            overflow: "hidden",
            border: "1px solid #e5e7eb",
          }}
        >
          <iframe
            title="Office Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1157.814246811843!2d78.54310874511992!3d17.418913121562706!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9b915155d0e1%3A0xabbfeb0eb4b11a6d!2sGenie%20Lamp%20PVT%20LTD%20Team!5e1!3m2!1sen!2sin!4v1763468956271!5m2!1sen!2sin"
            width="100%"
            height="360"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </>
  );
}
