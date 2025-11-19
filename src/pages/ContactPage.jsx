import { useState } from "react";
import Navbar from "../components/Navbar";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    // Hide the success message after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  return (
    <>
      <Navbar />

      {/* Page Header */}
      <div
        className="container-fluid"
        style={{
          background: "linear-gradient(90deg, #1ec0f1, #1d3ede)",
          padding: "60px 0",
          color: "white",
          textAlign: "center",
          marginBottom: "40px",
        }}
      >
        <h1 className="fw-bold">Contact Us</h1>
        <p style={{ maxWidth: "700px", margin: "10px auto" }}>
          Have questions or want to get in touch? We’re here to help!
        </p>
      </div>

      {/* Contact Section */}
      <div className="container mb-5">
        <div className="row">
          {/* Left Side – Form */}
          <div className="col-md-6 mb-4">
            <h3 className="mb-3">Send Us a Message</h3>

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
                type="text"
                className="form-control mb-3"
                placeholder="Phone Number"
                required
              />

              <textarea
                className="form-control mb-3"
                placeholder="Your Message"
                rows="5"
                required
              ></textarea>

              <button className="btn btn-primary px-4" type="submit">
                Submit
              </button>

              {/* Success Message */}
              {submitted && (
                <p
                  style={{
                    marginTop: "15px",
                    color: "green",
                    fontWeight: "600",
                  }}
                >
                  ✓ Your message has been successfully submitted!
                </p>
              )}
            </form>
          </div>

          {/* Right Side – Company Info */}
          <div className="col-md-6 mb-4">
            <h3 className="mb-3">Our Contact Details</h3>

            <div className="mb-3">
              <h5>📍 Address</h5>
              <p className="mb-0">
                Unit-NO: 7-140/1, <br />
                E 5, Nagendra Nagar, <br />
                Scientist Colony, Habsiguda, <br />
                Hyderabad - 500007
              </p>
            </div>

            <div className="mb-3">
              <h5>📞 Phone</h5>
              <p>+91 96525 97929</p>
            </div>

            <div className="mb-3">
              <h5>📧 Email</h5>
              <p>
                <a href="mailto:hr@agenielamp.com">hr@agenielamp.com</a>
              </p>
            </div>

            <div className="mb-3">
              <h5>🕒 Business Hours</h5>
              <p>Monday – Saturday: 9:00 AM – 7:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Google Map */}
      <div className="container mb-5">
        <h3 className="text-center mb-4">Find Us on Map</h3>

        <div
          className="map-container"
          style={{ borderRadius: "10px", overflow: "hidden" }}
        >
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1157.814246811843!2d78.54310874511992!3d17.418913121562706!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9b915155d0e1%3A0xabbfeb0eb4b11a6d!2sGenie%20Lamp%20PVT%20LTD%20Team!5e1!3m2!1sen!2sin!4v1763468956271!5m2!1sen!2sin"
            width="100%"
            height="350"
            frameBorder="0"
            style={{ border: 0 }}
            allowFullScreen=""
            aria-hidden="false"
            tabIndex="0"
          ></iframe>
        </div>
      </div>
    </>
  );
}
