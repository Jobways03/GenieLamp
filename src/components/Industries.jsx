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
import hotel from "../assets/images/industries/hotel.png";

import lt from "../assets/images/industries/lt.png";
import tcs from "../assets/images/industries/tcs.png";
import infosys from "../assets/images/industries/infosys.png";
import amazon from "../assets/images/industries/amazon.png";
import flipkart from "../assets/images/industries/flipkart.png";
import apollo from "../assets/images/industries/apollo.png";
import hdfc from "../assets/images/industries/hdfc.png";
import tata from "../assets/images/industries/tata.png"
import bluedart from "../assets/images/industries/bluedart.png"
import mahindra from "../assets/images/industries/mahindra.png"
import britania from "../assets/images/industries/britania.png"

export default function Industries() {
  const industries = [
    { img: it, title: "IT & Software" },
    { img: manufacturing, title: "Manufacturing & Engineering" },
    { img: retail, title: "Retail & E-commerce" },
    { img: logistics, title: "Logistics & Warehousing" },
    { img: hospitality, title: "Hospitality & Facility Management" },
    { img: healthcare, title: "Healthcare & Medical" },
    { img: education, title: "Education & Schools" },
    { img: banking, title: "Banking & Financial Institutions" },
    { img: aviation, title: "Aviation & Security Services" },
    { img: civil, title: "Civil" },
    { img: mechanical, title: "Mechanical" },
    { img: agriculture, title: "Agriculture" },
    // { img: hotel, title: "Hotel Management" },
  ];

  const logos = [
    lt,
    tcs,
    infosys,
    amazon,
    flipkart,
    apollo,
    hdfc,
    tata,
    bluedart,
    mahindra,
    britania,
  ];

  return (
    <div
      className="container-fluid"
      style={{
        paddingTop: "80px",
        paddingBottom: "80px",
        background: "#ffffff",
      }}
    >
      <div className="container">
        {/* Section Title */}
        <h2 className="text-center mb-5">Industries We Serve</h2>

        {/* Industries Grid */}
        <div className="row mb-5">
          {industries.map((item, index) => (
            <div className="col-6 col-md-4 col-lg-3 mb-4" key={index}>
              <div className="card shadow-sm border-0 text-center p-3 h-100">
                <img
                  src={item.img}
                  alt={item.title}
                  className="mx-auto"
                  style={{
                    width: "260px",
                    height: "260px",
                    objectFit: "contain",
                  }}
                />
                <h6 className="mt-3">{item.title}</h6>
              </div>
            </div>
          ))}
        </div>

        {/* Company Logos */}
        <h3 className="text-center mb-4">Trusted By Top Companies</h3>

        <div className="row justify-content-center">
          {logos.map((logo, index) => (
            <div className="col-4 col-md-2 mb-4 text-center" key={index}>
              <img
                src={logo}
                alt="company logo"
                style={{ width: "130px", height: "150px", objectFit: "contain" }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
