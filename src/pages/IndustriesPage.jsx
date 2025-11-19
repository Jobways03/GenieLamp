import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Industries from "../components/Industries";

export default function IndustriesPage() {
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
        <h1 className="fw-bold">Industries We Serve</h1>
        <p style={{ maxWidth: "750px", margin: "10px auto" }}>
          We provide manpower, recruitment, verification, and IT services across
          a wide range of industries and sectors.
        </p>
      </div>

      {/* Industries List */}
      <Industries />

      <Footer />
    </>
  );
}
