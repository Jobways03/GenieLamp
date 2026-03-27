import bannerImg from "../assets/images/banner-img.png";
import { Link } from "react-router-dom";

export default function Banner() {
  return (
    <div className="container-fluid gtco-banner-area">
      <div className="container">
        <div className="row align-items-center">
          {/* Left Side */}
          <div className="col-lg-6">
            <div className="banner-badge">
              <i className="fa fa-bolt"></i>
              Trusted by 900+ clients
            </div>

            <h1>
              We promise to bring the best{" "}
              <span>solution</span> for your business.
            </h1>

            <p className="banner-text">
              Genie Lamp provides the best and high-rated applications, staffing
              solutions, and IT support to clients across industries.
            </p>

            <Link to="/contact" className="banner-cta">
              Get Started
              <i className="fa fa-arrow-right"></i>
            </Link>
          </div>

          {/* Right Side */}
          <div className="col-lg-6 mt-5 mt-lg-0">
            <div className="banner-img-wrapper">
              <img
                src={bannerImg}
                alt="GenieLamp Solutions"
                className="img-fluid banner-main-img"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
