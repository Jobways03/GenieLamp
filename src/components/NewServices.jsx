import manpower from "../assets/images/new-services/manpower.png";
import recruitment from "../assets/images/new-services/recruitment.png";
import verification from "../assets/images/new-services/verification.png";
import credential from "../assets/images/new-services/credential.png";
import software from "../assets/images/new-services/software.png";
import training from "../assets/images/new-services/training.png";

const services = [
  {
    img: software,
    title: "Software, IT Solutions & Cloud Platforms",
    text: "Development of web apps, mobile apps, cloud software, platforms, integration systems, networking solutions, and IT consulting.",
  },
  {
    img: recruitment,
    title: "Domestic & International Recruitment",
    text: "Recruitment and deployment of professionals, engineers, skilled and unskilled workers across India and abroad.",
  },
  {
    img: verification,
    title: "Employee Background Verification",
    text: "Complete candidate background screening for high-trust roles across corporate, healthcare, government, education, airports, and financial sectors.",
  },
  {
    img: credential,
    title: "Employee Credential Verification",
    text: "Verification of identity, address, education, employment history, criminal records, financial background, and all employee credentials.",
  },
  {
    img: manpower,
    title: "Manpower Supply & Staffing Services",
    text: "Providing skilled, semi-skilled, unskilled, contract labor, and full-time staff across industries with complete workforce management solutions.",
  },
  {
    img: training,
    title: "Counseling, Training & Education Services",
    text: "Job-oriented training, soft skills, career counseling, and employability improvement programs.",
  },
];

export default function NewServices() {
  return (
    <div className="container-fluid new-services-section">
      <div className="container">
        <div className="text-center mb-4">
          <span className="section-badge">Our Expertise</span>
          <h2 className="section-title">Our Core Services</h2>
          <p className="section-subtitle">
            Comprehensive solutions tailored for businesses of all sizes
          </p>
        </div>

        <div className="row">
          {services.map((service, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card new-service-card shadow-sm h-100 p-3">
                <img
                  src={service.img}
                  alt={service.title}
                  style={{ height: "240px", borderRadius: "12px", objectFit: "cover" }}
                  className="mb-3"
                />
                <h4>{service.title}</h4>
                <p>{service.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
