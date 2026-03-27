import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import NewServices from "../components/NewServices";
import { Link } from "react-router-dom";

import webDesign from "../assets/images/web-design.png";
import marketing from "../assets/images/marketing.png";
import seo from "../assets/images/seo.png";
import graphics from "../assets/images/graphics-design.png";

const itServices = [
  {
    img: webDesign,
    title: "Web Design",
    text: "Expert UI/UX design services that create seamless, engaging digital experiences across all platforms.",
  },
  {
    img: seo,
    title: "SEO",
    text: "Boost your business visibility and search rankings with data-driven SEO strategies and optimization.",
  },
  {
    img: marketing,
    title: "Digital Marketing",
    text: "Grow your business with strategic marketing campaigns, social media management, and brand positioning.",
  },
  {
    img: graphics,
    title: "Graphics Design",
    text: "Creative layouts, modern visuals, branding assets, and compelling designs that elevate your identity.",
  },
];

const processSteps = [
  {
    icon: "fa-comments",
    step: "01",
    title: "Consultation",
    text: "We understand your needs, goals, and challenges through a detailed discovery session.",
  },
  {
    icon: "fa-clipboard-list",
    step: "02",
    title: "Strategy & Planning",
    text: "Our team designs a tailored plan with clear milestones and deliverables.",
  },
  {
    icon: "fa-cogs",
    step: "03",
    title: "Execution",
    text: "We deploy expert teams and proven processes to deliver high-quality results on time.",
  },
  {
    icon: "fa-chart-line",
    step: "04",
    title: "Ongoing Support",
    text: "Continuous monitoring, optimization, and dedicated support for long-term success.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      {/* ============ PAGE HEADER ============ */}
      <div className="services-page-header">
        <div className="container">
          <span className="section-badge" style={{ background: "rgba(255,255,255,0.15)", color: "#fff" }}>
            What We Offer
          </span>
          <h1>Our Services</h1>
          <p>
            Explore the complete range of professional services we offer to
            businesses, organizations, and individuals.
          </p>
        </div>
      </div>

      {/* ============ CORE SERVICES (6 CARDS) ============ */}
      <NewServices />

      {/* ============ HOW WE WORK — PROCESS ============ */}
      <div className="services-process-section">
        <div className="container">
          <div className="text-center mb-4">
            <span className="section-badge">Our Process</span>
            <h2 className="section-title">How We Work</h2>
            <p className="section-subtitle">
              A streamlined approach that ensures quality at every step
            </p>
          </div>

          <div className="row">
            {processSteps.map((item, index) => (
              <div className="col-md-6 col-lg-3 mb-4" key={index}>
                <div className="process-card">
                  <div className="process-step-number">{item.step}</div>
                  <div className="process-icon">
                    <i className={`fa ${item.icon}`}></i>
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ============ IT DESIGN & DEVELOPMENT ============ */}
      <div className="services-it-section">
        <div className="container">
          <div className="text-center mb-4">
            <span className="section-badge">IT Solutions</span>
            <h2 className="section-title">IT Design & Development</h2>
            <p className="section-subtitle">
              Product development, conceptualization, design, and feature
              enhancement for all kinds of digital systems
            </p>
          </div>

          <div className="row">
            {itServices.map((item, index) => (
              <div className="col-md-6 col-lg-3 mb-4" key={index}>
                <div className="it-service-card">
                  <div className="it-service-icon">
                    <img src={item.img} alt={item.title} />
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ============ CTA SECTION ============ */}
      <div className="services-cta-section">
        <div className="container text-center">
          <h2>Ready to Transform Your Business?</h2>
          <p>
            Let's discuss how GenieLamp can help you achieve your goals with
            the right talent and technology.
          </p>
          <Link to="/contact" className="banner-cta">
            Contact Us Today <i className="fa fa-arrow-right"></i>
          </Link>
        </div>
      </div>

      <Footer />
    </>
  );
}
