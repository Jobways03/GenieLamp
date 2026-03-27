import it from "../assets/images/industries/it.png";
import manufacturing from "../assets/images/industries/manufacturing.png";
import retail from "../assets/images/industries/retail.png";
import logistics from "../assets/images/industries/logistics.png";
import hospitality from "../assets/images/industries/hospitality.png";
import healthcare from "../assets/images/industries/healthcare.png";
import education from "../assets/images/industries/education.png";
import banking from "../assets/images/industries/banking.png";
import aviation from "../assets/images/industries/aviation.png";
import civil from "../assets/images/industries/civil.png";
import mechanical from "../assets/images/industries/mechanical.png";
import agriculture from "../assets/images/industries/agriculture.png";

import lt from "../assets/images/industries/lt.png";
import tcs from "../assets/images/industries/tcs.png";
import infosys from "../assets/images/industries/infosys.png";
import amazon from "../assets/images/industries/amazon.png";
import flipkart from "../assets/images/industries/flipkart.png";
import apollo from "../assets/images/industries/apollo.png";
import hdfc from "../assets/images/industries/hdfc.png";
import tata from "../assets/images/industries/tata.png";
import bluedart from "../assets/images/industries/bluedart.png";
import mahindra from "../assets/images/industries/mahindra.png";
import britania from "../assets/images/industries/britania.png";

const industries = [
  { img: it, title: "IT & Software" },
  { img: manufacturing, title: "Manufacturing & Engineering" },
  { img: retail, title: "Retail & E-commerce" },
  { img: logistics, title: "Logistics & Warehousing" },
  { img: hospitality, title: "Hospitality & Facility Mgmt" },
  { img: healthcare, title: "Healthcare & Medical" },
  { img: education, title: "Education & Schools" },
  { img: banking, title: "Banking & Financial" },
  { img: aviation, title: "Aviation & Security" },
  { img: civil, title: "Civil" },
  { img: mechanical, title: "Mechanical" },
  { img: agriculture, title: "Agriculture" },
];

const logos = [lt, tcs, infosys, amazon, flipkart, apollo, hdfc, tata, bluedart, mahindra, britania];

export default function Industries() {
  return (
    <div className="container-fluid" style={{ padding: "60px 0", background: "#ffffff" }}>
      <div className="container">
        {/* Title */}
        <div className="text-center mb-4">
          <span className="section-badge">Industries</span>
          <h2 className="section-title">Industries We Serve</h2>
          <p className="section-subtitle">
            Providing workforce, recruitment, and technology solutions across all major sectors
          </p>
        </div>

        {/* Industries Grid */}
        <div className="row mb-5">
          {industries.map((item, index) => (
            <div className="col-6 col-md-4 col-lg-3 mb-4" key={index}>
              <div className="industries-grid-card">
                <img
                  src={item.img}
                  alt={item.title}
                  className="mx-auto"
                  style={{
                    width: "200px",
                    height: "200px",
                    objectFit: "contain",
                  }}
                />
                <h6 className="mt-2">{item.title}</h6>
              </div>
            </div>
          ))}
        </div>

        {/* Company Logos */}
        <div className="text-center mt-5 pt-4" style={{ borderTop: "1px solid #f0f0f0" }}>
          <span className="section-badge">Partners</span>
          <h3
            className="mb-4"
            style={{ fontSize: "24px", fontWeight: "700", color: "#111827" }}
          >
            Trusted By Top Companies
          </h3>

          <div className="logo-strip">
            {logos.map((logo, index) => (
              <img src={logo} alt="company logo" key={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
