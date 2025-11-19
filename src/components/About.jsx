import webDesign from "../assets/images/web-design.png";
import marketing from "../assets/images/marketing.png";
import seo from "../assets/images/seo.png";
import graphics from "../assets/images/graphics-design.png";

export default function About() {
  return (
    <div
      className="container-fluid gtco-features"
      id="about"
      style={{ paddingTop: "80px", paddingBottom: "80px" }}
    >
      <div className="container">
        <div className="row">
          {/* LEFT SIDE */}
          <div className="col-lg-4">
            <h2>IT Design & Development</h2>
            <p>
              Our IT design services include product development,
              conceptualization, design, and feature enhancement for all kinds
              of digital systems.
            </p>

            <a href="#" className="btn btn-primary">
              All Services{" "}
              <i
                className="fa fa-angle-right"
                style={{ marginLeft: "5px" }}
              ></i>
            </a>
          </div>

          {/* RIGHT SIDE WITH SVG + CARDS */}
          <div className="col-lg-8 position-relative">
            {/* Background SVG */}
            <svg
              id="bg-services"
              width="100%"
              viewBox="0 0 1000 800"
              style={{
                position: "absolute",
                top: "-50px",
                left: 0,
                zIndex: -1,
              }}
            >
              <defs>
                <linearGradient
                  id="PSgrad_02"
                  x1="64.279%"
                  x2="0%"
                  y1="76.604%"
                  y2="0%"
                >
                  <stop
                    offset="0%"
                    stopColor="rgb(1,230,248)"
                    stopOpacity="1"
                  />
                  <stop
                    offset="100%"
                    stopColor="rgb(29,62,222)"
                    stopOpacity="1"
                  />
                </linearGradient>
              </defs>
              <path
                fillRule="evenodd"
                opacity="0.1"
                fill="url(#PSgrad_02)"
                d="M801.878,3.146 L116.381,128.537 C26.052,145.060 -21.235,229.535 9.856,312.073 
                   L159.806,710.157 C184.515,775.753 264.901,810.334 338.020,792.380 
                   L907.021,652.668 C972.912,636.489 1019.383,573.766 1011.301,510.470 
                   L962.013,124.412 C951.950,45.594 881.254,-11.373 801.878,3.146 Z"
              />
            </svg>

            {/* SERVICE CARDS */}
            <div className="row">
              <div className="col-6">
                <div
                  className="card text-center border-0 shadow-sm"
                  style={{ marginBottom: "30px" }}
                >
                  <div className="oval">
                    <img
                      src={webDesign}
                      alt="Web Design"
                      className="card-img-top"
                      style={{ height: "80px", objectFit: "contain" }}
                    />
                  </div>
                  <div className="card-body">
                    <h3 className="card-title">Web Design</h3>
                    <p className="card-text">
                      Expert UI/UX design services for all platforms.
                    </p>
                  </div>
                </div>

                <div className="card text-center border-0 shadow-sm">
                  <div className="oval">
                    <img
                      src={marketing}
                      alt="Marketing"
                      className="card-img-top"
                      style={{ height: "80px", objectFit: "contain" }}
                    />
                  </div>
                  <div className="card-body">
                    <h3 className="card-title">Marketing</h3>
                    <p className="card-text">
                      Grow your business with strategic marketing.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-6">
                <div
                  className="card text-center border-0 shadow-sm"
                  style={{ marginBottom: "30px" }}
                >
                  <div className="oval">
                    <img
                      src={seo}
                      alt="SEO"
                      className="card-img-top"
                      style={{ height: "80px", objectFit: "contain" }}
                    />
                  </div>
                  <div className="card-body">
                    <h3 className="card-title">SEO</h3>
                    <p className="card-text">
                      Boost your business visibility and ranking.
                    </p>
                  </div>
                </div>

                <div className="card text-center border-0 shadow-sm">
                  <div className="oval">
                    <img
                      src={graphics}
                      alt="Graphics"
                      className="card-img-top"
                      style={{ height: "80px", objectFit: "contain" }}
                    />
                  </div>
                  <div className="card-body">
                    <h3 className="card-title">Graphics Design</h3>
                    <p className="card-text">
                      Creative layouts and modern visuals for brands.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
