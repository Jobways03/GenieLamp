import bannerImg from "../assets/images/banner-img.png";

export default function Banner() {
  return (
    <div
      className="container-fluid gtco-banner-area"
      style={{ paddingTop: "60px", paddingBottom: "60px" }}
    >
      <div className="container">
        <div className="row align-items-center">
          {/* Left Side Text */}
          <div className="col-md-6">
            <h1>
              We promise to bring the best{" "}
              <span style={{ color: "#1d3ede" }}>solution</span> for your
              business.
            </h1>
            <p>
              Genie Lamp provides the best and high-rated applications and
              support to clients.
            </p>

            <a href="#contact" className="btn btn-primary">
              Contact Us{" "}
              <i
                className="fa fa-angle-right"
                style={{ marginLeft: "5px" }}
              ></i>
            </a>
          </div>

          {/* Right Side Image */}
          <div className="col-md-6">
            <div
              className="card border-0 shadow-sm"
              style={{ borderRadius: "12px" }}
            >
              <img
                src={bannerImg}
                alt="Banner"
                className="img-fluid card-img-top"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
