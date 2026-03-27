import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Industries from "../components/Industries";

export default function IndustriesPage() {
  return (
    <>
      <Navbar />

      {/* ============ PAGE HEADER ============ */}
      <div className="industries-page-header">
        <div className="container">
          <span
            className="section-badge"
            style={{ background: "rgba(255,255,255,0.15)", color: "#fff" }}
          >
            Sectors
          </span>
          <h1>Industries We Serve</h1>
          <p>
            We provide manpower, recruitment, verification, and IT services
            across a wide range of industries and sectors.
          </p>
        </div>
      </div>

      {/* Industries List */}
      <Industries />

      <Footer />
    </>
  );
}
