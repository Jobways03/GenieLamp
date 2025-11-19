import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import NewServices from "../components/NewServices";
import About from "../components/About"; // contains the old 4 cards

export default function ServicesPage() {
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
        <h1 className="fw-bold">Our Services</h1>
        <p style={{ maxWidth: "700px", margin: "10px auto" }}>
          Explore the complete range of professional services we offer to
          businesses, organizations, and individuals.
        </p>
      </div>

      {/* New company objective services */}
      <NewServices />

      {/* Old services (Web Design, SEO, Marketing, etc.) */}
     
      <Footer />
    </>
  );
}
