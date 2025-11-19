import manpower from "../assets/images/new-services/manpower.png";
import recruitment from "../assets/images/new-services/recruitment.png";
import verification from "../assets/images/new-services/verification.png";
import credential from "../assets/images/new-services/credential.png";
import software from "../assets/images/new-services/software.png";
import training from "../assets/images/new-services/training.png";

export default function NewServices() {
  return (
    <div
      className="container-fluid"
      style={{
        paddingTop: "80px",
        paddingBottom: "80px",
        background: "#f8faff",
      }}
    >
      <div className="container">
        <h2 className="text-center mb-5">Our Core Services</h2>

        <div className="row">
          {/* 1 - Manpower Supply */}
          <div className="col-md-4 mb-4">
            <div className="card shadow-sm border-0 h-100 p-3">
              <img
                src={software}
                alt=""
                style={{ height: "270px" }}
                className="mb-3"
              />
              <h4>Software, IT Solutions & Cloud Platforms</h4>
              <p>
                Development of web apps, mobile apps, cloud software, platforms,
                integration systems, networking solutions, and IT consulting.
              </p>
            </div>
          </div>
          {/* 2 - Recruitment */}
          <div className="col-md-4 mb-4">
            <div className="card shadow-sm border-0 h-100 p-3">
              <img
                src={recruitment}
                alt=""
                // style={{ width: "70px" }}
                className="mb-3"
              />
              <h4>Domestic & International Recruitment</h4>
              <p>
                Recruitment and deployment of professionals, engineers, skilled
                and unskilled workers across India and abroad.
              </p>
            </div>
          </div>

          {/* 3 - Background Verification */}
          <div className="col-md-4 mb-4">
            <div className="card shadow-sm border-0 h-100 p-3">
              <img
                src={verification}
                alt=""
                style={{ height: "270px" }}
                className="mb-3"
              />
              <h4>Employee Background Verification</h4>
              <p>
                Complete candidate background screening for high-trust roles
                across corporate, healthcare, government, education, airports,
                and financial sectors.
              </p>
            </div>
          </div>

          {/* 4 - Credential Verification */}
          <div className="col-md-4 mb-4">
            <div className="card shadow-sm border-0 h-100 p-3">
              <img
                src={credential}
                alt=""
                style={{ height: "270px" }}
                className="mb-3"
              />
              <h4>Employee Credential Verification</h4>
              <p>
                Verification of identity, address, education, employment
                history, criminal records, financial background, and all
                employee credentials.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card shadow-sm border-0 h-100 p-3">
              <img
                src={manpower}
                alt=""
                style={{ height: "270px" }}
                className="mb-3"
              />
              <h4>Manpower Supply & Staffing Services</h4>
              <p>
                Providing skilled, semi-skilled, unskilled, contract labor, and
                full-time staff across industries with complete staffing and
                workforce management solutions.
              </p>
            </div>
          </div>

          {/* 5 - Software & IT Solutions */}

          {/* 6 - Training & Counseling */}
          <div className="col-md-4 mb-4">
            <div className="card shadow-sm border-0 h-100 p-3">
              <img
                src={training}
                alt=""
                style={{ height: "270px" }}
                className="mb-3"
              />
              <h4>Counseling, Training & Education Services</h4>
              <p>
                Job-oriented training, soft skills, career counseling, and
                employability improvement programs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
