import quality from "../assets/images/quality-results.png";
import analytics from "../assets/images/analytics.png";
import pricing from "../assets/images/affordable-pricing.png";
import easy from "../assets/images/easy-to-use.png";
import support from "../assets/images/free-support.png";
import increase from "../assets/images/effectively-increase.png";

export default function FeatureList() {
  return (
    <div
      className="container-fluid gtco-features-list"
      style={{ paddingTop: "80px", paddingBottom: "80px" }}
    >
      <div className="container">
        <div className="row" style={{ textAlign: "justify" }}>
          {/* 1 - Medical Billing */}
          <div className="media col-md-6 col-lg-4 mb-4">
            <div className="oval mr-4">
              <img src={quality} alt="" className="align-self-start" />
            </div>
            <div className="media-body">
              <h5 className="mb-0">Medical Billing</h5>
              We deliver high-quality revenue cycle services by following strict
              compliance, reducing A/R, minimizing bad debt and enabling faster
              payments. Our end-to-end claims management supports practices in
              focusing on patient care instead of finances.
            </div>
          </div>

          {/* 2 - Medical Transcription */}
          <div className="media col-md-6 col-lg-4 mb-4">
            <div className="oval mr-4">
              <img src={analytics} alt="" className="align-self-start" />
            </div>
            <div className="media-body">
              <h5 className="mb-0">Medical Transcription</h5>
              We provide accurate and reliable HIPAA-compliant medical
              transcription services to clinics, hospitals, and healthcare
              organizations, ensuring world-class data security and encryption
              with full compliance.
            </div>
          </div>

          {/* 3 - Medical Coding */}
          <div className="media col-md-6 col-lg-4 mb-4">
            <div className="oval mr-4">
              <img src={pricing} alt="" className="align-self-start" />
            </div>
            <div className="media-body">
              <h5 className="mb-0">Medical Coding</h5>
              We offer professional medical coding services handled by certified
              coders (AAPC / AHIMA), covering 80+ specialties. We also provide
              ICD-10 training programs for continuous compliance.
            </div>
          </div>

          {/* 4 - Credentialing */}
          <div className="media col-md-6 col-lg-4 mb-4">
            <div className="oval mr-4">
              <img src={easy} alt="" className="align-self-start" />
            </div>
            <div className="media-body">
              <h5 className="mb-0">Credentialing</h5>
              We assist in complete provider enrollment and credentialing,
              dealing with insurance companies, maintaining credentialing
              status, managing hospital privileges, and handling
              re-appointments.
            </div>
          </div>

          {/* 5 - Practice Consulting */}
          <div className="media col-md-6 col-lg-4 mb-4">
            <div className="oval mr-4">
              <img src={support} alt="" className="align-self-start" />
            </div>
            <div className="media-body">
              <h5 className="mb-0">Practice Consulting</h5>
              We provide strategy consulting for medical practices, optimizing
              operational and clinical workflows, guiding EHR implementation,
              and improving process efficiency end-to-end.
            </div>
          </div>

          {/* 6 - Compliance Audits */}
          <div className="media col-md-6 col-lg-4 mb-4">
            <div className="oval mr-4">
              <img src={increase} alt="" className="align-self-start" />
            </div>
            <div className="media-body">
              <h5 className="mb-0">Compliance Audits</h5>
              Our 360° compliance audits minimize denials, ensure regulatory
              adherence, reduce financial risks, and provide detailed findings
              based on historical chart review and reimbursement analysis.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
