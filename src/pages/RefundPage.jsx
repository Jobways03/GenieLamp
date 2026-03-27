import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function RefundPage() {
  return (
    <>
      <Navbar />

      <div className="legal-page-header">
        <div className="container">
          <span
            className="section-badge"
            style={{ background: "rgba(255,255,255,0.15)", color: "#fff" }}
          >
            Legal
          </span>
          <h1>Cancellation & Refund Policy</h1>
          <p>
            Our policies on service cancellations, refunds, and dispute
            resolution.
          </p>
        </div>
      </div>

      <section className="legal-content">
        <div className="container">
          <div className="legal-card">
            <p className="legal-updated">Last Updated: March 2026</p>

            {/* 1 */}
            <h2>1. Overview</h2>
            <p>
              1.1 This Cancellation & Refund Policy ("Policy") applies to all
              services provided by GenieLamp Private Limited ("Company", "we",
              "us"), including but not limited to: manpower supply & staffing,
              domestic & international recruitment, employee background
              verification, credential verification, software & IT solutions,
              cloud platforms, and counseling, training & education services.
            </p>
            <p>
              1.2 By engaging with or purchasing any Company service, you
              acknowledge and agree to the terms outlined in this Policy.
            </p>

            {/* 2 */}
            <h2>2. Service Cancellation</h2>
            <h3>2.1 Cancellation by the Client</h3>
            <p>
              2.1.1 Clients may request cancellation of a service engagement by
              submitting a written request to{" "}
              <strong>hr@agenielamp.com</strong> before the commencement of the
              service delivery.
            </p>
            <p>
              2.1.2 Cancellation requests made <strong>before</strong> the
              service has commenced will be eligible for a full refund, minus any
              administrative or processing fees already incurred.
            </p>
            <p>
              2.1.3 Cancellation requests made <strong>after</strong> the
              service delivery has commenced will be evaluated on a case-by-case
              basis. Partial refunds may be issued at the sole discretion of the
              Company, based on the work completed and resources deployed.
            </p>

            <h3>2.2 Cancellation by the Company</h3>
            <p>
              2.2.1 The Company reserves the right to cancel or discontinue any
              service engagement if: (a) the client fails to provide necessary
              information or cooperation required for service delivery; (b) the
              client breaches these Terms or any applicable service agreement;
              (c) force majeure events prevent service delivery.
            </p>
            <p>
              2.2.2 In the event of cancellation by the Company for reasons not
              attributable to the client, a full refund of any unused prepaid
              fees will be issued.
            </p>

            {/* 3 */}
            <h2>3. Refund Policy</h2>
            <h3>3.1 Staffing & Manpower Services</h3>
            <p>
              3.1.1 For manpower supply and staffing engagements, refunds are not
              applicable once personnel have been deployed to the client's
              location.
            </p>
            <p>
              3.1.2 If the deployed personnel do not meet the agreed-upon
              qualifications or requirements, the Company will provide a
              replacement at no additional cost within a reasonable timeframe.
            </p>
            <p>
              3.1.3 Any disputes regarding personnel quality must be raised
              within <strong>7 business days</strong> of deployment.
            </p>

            <h3>3.2 Recruitment Services</h3>
            <p>
              3.2.1 Recruitment service fees are non-refundable once a candidate
              has been successfully placed and has joined the client's
              organization.
            </p>
            <p>
              3.2.2 If a placed candidate leaves within the agreed guarantee
              period (as specified in the service agreement), the Company will
              provide a one-time replacement at no additional cost.
            </p>
            <p>
              3.2.3 Refund of recruitment fees may be considered if the Company
              is unable to provide a suitable candidate within the agreed
              timeline, subject to the terms of the specific service agreement.
            </p>

            <h3>3.3 Background & Credential Verification Services</h3>
            <p>
              3.3.1 Verification service fees are non-refundable once the
              verification process has been initiated.
            </p>
            <p>
              3.3.2 If a verification report contains errors attributable to the
              Company, we will re-conduct the verification at no additional
              charge.
            </p>

            <h3>3.4 Software, IT Solutions & Cloud Platforms</h3>
            <p>
              3.4.1 For software development and IT solution projects, refunds
              are subject to the terms of the specific project agreement or
              Statement of Work (SOW).
            </p>
            <p>
              3.4.2 If a project is cancelled before development has commenced,
              a refund of up to 90% of the prepaid amount will be issued, with
              10% retained for administrative and planning costs.
            </p>
            <p>
              3.4.3 For projects already in progress, refunds will be calculated
              based on the percentage of work completed and deliverables
              submitted.
            </p>

            <h3>3.5 Training & Counseling Services</h3>
            <p>
              3.5.1 Cancellation requests for training programs must be made at
              least <strong>5 business days</strong> before the scheduled start
              date for a full refund.
            </p>
            <p>
              3.5.2 Cancellations made within 5 business days of the start date
              will receive a 50% refund.
            </p>
            <p>
              3.5.3 No refund will be issued once the training program has
              commenced or if the participant has attended any session.
            </p>
            <p>
              3.5.4 Transfer to a future batch (if available) may be permitted
              at the Company's sole discretion.
            </p>

            {/* 4 */}
            <h2>4. Refund Process</h2>
            <p>
              4.1 All refund requests must be submitted in writing to{" "}
              <strong>hr@agenielamp.com</strong> with the following details:
            </p>
            <ul>
              <li>Your name and contact information</li>
              <li>Service name and agreement/invoice reference number</li>
              <li>Reason for the cancellation or refund request</li>
              <li>Any supporting documentation</li>
            </ul>
            <p>
              4.2 Refund requests will be acknowledged within{" "}
              <strong>3 business days</strong> and processed within{" "}
              <strong>15 business days</strong> from the date of approval.
            </p>
            <p>
              4.3 Approved refunds will be credited to the original payment
              method used for the transaction.
            </p>
            <p>
              4.4 The Company reserves the right to deduct any applicable bank
              charges, transaction fees, or administrative costs from the refund
              amount.
            </p>

            {/* 5 */}
            <h2>5. Non-Refundable Items</h2>
            <p>The following are non-refundable under any circumstances:</p>
            <ul>
              <li>
                Government fees, statutory charges, or third-party costs
                incurred on behalf of the client (e.g., visa processing,
                background check fees paid to external agencies)
              </li>
              <li>
                Services that have been fully delivered and accepted by the
                client
              </li>
              <li>
                Customized software or solutions developed to client
                specifications
              </li>
              <li>Consultation fees for completed advisory sessions</li>
            </ul>

            {/* 6 */}
            <h2>6. Dispute Resolution</h2>
            <p>
              6.1 If you are dissatisfied with our cancellation or refund
              decision, you may escalate the matter by writing to{" "}
              <strong>hr@agenielamp.com</strong> with the subject line "Refund
              Dispute."
            </p>
            <p>
              6.2 The Company will review the dispute and respond within{" "}
              <strong>10 business days</strong>.
            </p>
            <p>
              6.3 If the dispute remains unresolved, it shall be subject to
              arbitration as outlined in our Terms of Service, with the seat of
              arbitration in Hyderabad, Telangana, India.
            </p>

            {/* 7 */}
            <h2>7. Modifications to This Policy</h2>
            <p>
              7.1 The Company reserves the right to modify this Policy at any
              time. Changes will be effective upon posting on the Website.
            </p>
            <p>
              7.2 Your continued use of the Company Products and Services after
              any modification constitutes your acceptance of the updated Policy.
            </p>

            {/* 8 */}
            <h2>8. Contact</h2>
            <p>
              For cancellation or refund requests, or any questions regarding
              this Policy, please contact:
            </p>
            <div className="legal-contact-block">
              <p>
                <strong>GenieLamp Private Limited</strong>
              </p>
              <p>43, Shramik Nagar, Vinayak Nagar</p>
              <p>Hyderabad, Telangana, India – 500047</p>
              <p>
                Email:{" "}
                <a href="mailto:hr@agenielamp.com">hr@agenielamp.com</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
