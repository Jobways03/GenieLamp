import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      {/* Page Header — DO NOT TOUCH */}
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
        <h1 className="fw-bold">About GenieLamp Pvt Ltd</h1>
        <p style={{ maxWidth: "750px", margin: "10px auto" }}>
          Building world-class staffing, recruitment, verification, and
          technology solutions for businesses of all sizes.
        </p>
      </div>

      {/* IMPROVED ABOUT SECTION */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto 80px",
          padding: "0 20px",
          fontSize: "17px",
          lineHeight: "1.85",
          color: "#333",
        }}
      >
        {/* WHO WE ARE */}
        <section style={{ marginBottom: "50px" }}>
          <h2
            style={{
              fontSize: "30px",
              color: "#1d3ede",
              fontWeight: "700",
              marginBottom: "15px",
            }}
          >
            Who We Are
          </h2>

          <p style={{ marginBottom: "16px" }}>
            GenieLamp Pvt Ltd is a multi-service organization offering manpower
            solutions, domestic & international recruitment, background
            verification, credential checks, IT software development, cloud
            platforms, and professional training services.
          </p>

          <p>
            Our experienced team and quality-driven approach help enterprises,
            SMEs, institutions, and high-security sectors with reliable
            workforce and technology services.
          </p>
        </section>

        {/* MISSION + VISION CARDS */}
        <div
          style={{
            display: "flex",
            gap: "25px",
            flexWrap: "wrap",
            marginBottom: "50px",
          }}
        >
          {/* Mission Card */}
          <div
            style={{
              flex: "1",
              minWidth: "280px",
              background: "#ffffff",
              borderRadius: "12px",
              padding: "25px 30px",
              boxShadow: "0 4px 14px rgba(0,0,0,0.07)",
            }}
          >
            <h3
              style={{
                fontSize: "24px",
                color: "#1d3ede",
                fontWeight: "700",
                marginBottom: "10px",
              }}
            >
              Our Mission
            </h3>
            <p>
              To empower businesses with reliable manpower, verified talent, and
              modern IT solutions that enhance efficiency, trust, and long-term
              growth.
            </p>
          </div>

          {/* Vision Card */}
          <div
            style={{
              flex: "1",
              minWidth: "280px",
              background: "#ffffff",
              borderRadius: "12px",
              padding: "25px 30px",
              boxShadow: "0 4px 14px rgba(0,0,0,0.07)",
            }}
          >
            <h3
              style={{
                fontSize: "24px",
                color: "#1d3ede",
                fontWeight: "700",
                marginBottom: "10px",
              }}
            >
              Our Vision
            </h3>
            <p>
              To be India's most trusted partner for staffing, recruitment,
              verification, and software services — delivering excellence
              through innovation, integrity, and customer satisfaction.
            </p>
          </div>
        </div>

        {/* WHY CHOOSE US */}
        <section>
          <h2
            style={{
              fontSize: "30px",
              color: "#1d3ede",
              fontWeight: "700",
              marginBottom: "20px",
            }}
          >
            Why Choose Us
          </h2>

          <ul
            style={{
              paddingLeft: "22px",
              lineHeight: "1.9",
              fontSize: "17px",
              marginBottom: "20px",
              listStyle:"dot"
            }}
          >
            <li>Certified and compliant background verification processes</li>
            <li>
              Strong expertise in IT, cloud, software, and digital platforms
            </li>
            <li>Dedicated team for domestic and international recruitment</li>
            <li>Highly reliable workforce supply across industries</li>
            <li>Quality-driven, transparent, and process-focused operations</li>
            <li>Corporate-friendly pricing and quick turnaround times</li>
          </ul>
        </section>
      </div>

      <Footer />
    </>
  );
}
