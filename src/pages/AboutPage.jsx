import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

const whyChooseUs = [
  {
    icon: "fa-shield-halved",
    title: "Certified Verification",
    text: "Compliant background and credential verification processes trusted by enterprises.",
  },
  {
    icon: "fa-laptop-code",
    title: "IT & Cloud Expertise",
    text: "Strong capabilities in software development, cloud platforms, and digital solutions.",
  },
  {
    icon: "fa-globe",
    title: "Global Recruitment",
    text: "Dedicated team for domestic and international recruitment across industries.",
  },
  {
    icon: "fa-users",
    title: "Reliable Workforce",
    text: "Skilled, semi-skilled, and unskilled manpower supply with complete management.",
  },
  {
    icon: "fa-chart-bar",
    title: "Quality-Driven",
    text: "Transparent, process-focused operations with strict quality standards at every step.",
  },
  {
    icon: "fa-bolt",
    title: "Fast Turnaround",
    text: "Corporate-friendly pricing and quick delivery timelines to keep your business moving.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      {/* ============ PAGE HEADER ============ */}
      <div className="about-page-header">
        <div className="container">
          <span
            className="section-badge"
            style={{ background: "rgba(255,255,255,0.15)", color: "#fff" }}
          >
            About Us
          </span>
          <h1>About GenieLamp Pvt Ltd</h1>
          <p>
            Building world-class staffing, recruitment, verification, and
            technology solutions for businesses of all sizes.
          </p>
        </div>
      </div>

      {/* ============ WHO WE ARE ============ */}
      <section className="about-who-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <span className="section-badge">Our Story</span>
              <h2 className="about-section-heading">Who We Are</h2>
              <p className="about-body-text">
                GenieLamp Pvt Ltd is a multi-service organization offering
                manpower solutions, domestic & international recruitment,
                background verification, credential checks, IT software
                development, cloud platforms, and professional training services.
              </p>
              <p className="about-body-text">
                Our experienced team and quality-driven approach help
                enterprises, SMEs, institutions, and high-security sectors with
                reliable workforce and technology services.
              </p>
            </div>

            <div className="col-lg-6">
              <div className="about-stats-grid">
                <div className="about-stat-card">
                  <h3>941+</h3>
                  <p>Happy Clients</p>
                </div>
                <div className="about-stat-card">
                  <h3>530+</h3>
                  <p>Projects Completed</p>
                </div>
                <div className="about-stat-card">
                  <h3>12+</h3>
                  <p>Industries Served</p>
                </div>
                <div className="about-stat-card">
                  <h3>200%</h3>
                  <p>Business Growth</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ MISSION + VISION ============ */}
      <section className="about-mv-section">
        <div className="container">
          <div className="row">
            <div className="col-md-6 mb-4">
              <div className="about-mv-card">
                <div className="about-mv-icon">
                  <i className="fa fa-rocket"></i>
                </div>
                <h3>Our Mission</h3>
                <p>
                  To empower businesses with reliable manpower, verified talent,
                  and modern IT solutions that enhance efficiency, trust, and
                  long-term growth.
                </p>
              </div>
            </div>
            <div className="col-md-6 mb-4">
              <div className="about-mv-card">
                <div className="about-mv-icon">
                  <i className="fa fa-eye"></i>
                </div>
                <h3>Our Vision</h3>
                <p>
                  To be India's most trusted partner for staffing, recruitment,
                  verification, and software services — delivering excellence
                  through innovation, integrity, and customer satisfaction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section className="about-why-section">
        <div className="container">
          <div className="text-center mb-4">
            <span className="section-badge">Our Edge</span>
            <h2 className="section-title">Why Choose Us</h2>
            <p className="section-subtitle">
              What makes GenieLamp the right partner for your business
            </p>
          </div>

          <div className="row">
            {whyChooseUs.map((item, index) => (
              <div className="col-md-6 col-lg-4 mb-4" key={index}>
                <div className="about-why-card">
                  <div className="about-why-icon">
                    <i className={`fa ${item.icon}`}></i>
                  </div>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <div className="services-cta-section">
        <div className="container text-center">
          <h2>Let's Build Something Great Together</h2>
          <p>
            Whether you need talent, technology, or verification — GenieLamp has
            you covered.
          </p>
          <Link to="/contact" className="banner-cta">
            Get in Touch <i className="fa fa-arrow-right"></i>
          </Link>
        </div>
      </div>

      <Footer />
    </>
  );
}
