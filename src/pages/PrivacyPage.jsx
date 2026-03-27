import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function PrivacyPage() {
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
          <h1>Privacy Policy</h1>
          <p>
            How we collect, use, and protect your personal information.
          </p>
        </div>
      </div>

      <section className="legal-content">
        <div className="container">
          <div className="legal-card">
            <p className="legal-updated">Last Updated: March 2026</p>

            {/* 1 */}
            <h2>1. About This Policy</h2>
            <p>
              1.1 Any reference to "we", "us", or "our" are references to
              GenieLamp Private Limited, the owner and operator of
              www.agenielamp.com (the "Website").
            </p>
            <p>
              1.2 This Privacy Policy (the "Policy") governs information you
              provide to us or that we learn from your use of the Website, and
              constitutes a legal agreement between you (the user) and the
              Company (the owner).
            </p>
            <p>
              1.3 This Policy describes how we may collect, use, store, and in
              some instances share your personal information. Our policies do not
              apply to third-party websites that may be linked from our Website.
            </p>
            <p>
              1.4 GenieLamp may provide hyperlinks to websites of other
              companies to which this Policy does not apply. We cannot and do not
              assume responsibility for the privacy policies or practices of any
              third parties.
            </p>

            {/* 2 */}
            <h2>2. Information We Collect</h2>
            <h3>2.1 General Information</h3>
            <p>
              In general, you can visit the Website without revealing any
              personally identifiable information. However, when you choose to
              register, submit inquiries, or engage with our services, we may
              collect the following:
            </p>
            <ul>
              <li>
                Contact information: name, email address, mailing address, phone
                number
              </li>
              <li>
                Business information: company name, designation, industry,
                staffing requirements
              </li>
              <li>
                Financial information (if applicable): billing details for
                service payments
              </li>
              <li>
                Information provided via forms, emails, or direct communication
              </li>
              <li>
                Server logs: IP address, browser type, referring/exit pages,
                pages viewed, domain names, and other automatically recorded data
              </li>
            </ul>

            <h3>2.2 Automatically Collected Data</h3>
            <p>
              When you use the Website, our servers automatically record certain
              information that your web browser sends. This data, which does not
              personally identify you, is used to analyze trends, gather
              demographic information, and improve our services.
            </p>

            {/* 3 */}
            <h2>3. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>
                Process and fulfill your service requests (staffing,
                recruitment, verification, IT solutions)
              </li>
              <li>
                Communicate with you regarding inquiries, service updates, and
                support
              </li>
              <li>Improve and personalize your experience on the Website</li>
              <li>
                Send promotional communications (with your consent; you may
                opt-out at any time)
              </li>
              <li>Comply with legal obligations and enforce our Terms</li>
              <li>
                Analyze usage patterns to improve the Website and our services
              </li>
            </ul>

            {/* 4 */}
            <h2>4. Cookies & Tracking</h2>
            <p>
              4.1 The Website uses "cookies" — small software tags stored on
              your device — to identify users and remember preferences for
              optimal service performance.
            </p>
            <p>
              4.2 The information we collect with cookies is not sold, rented, or
              shared with outside parties.
            </p>
            <p>
              4.3 Users who disable their browser's ability to accept cookies
              may browse the Website but may not be able to use all features
              fully.
            </p>
            <p>
              4.4 We use both session cookies (expire when you close your
              browser) and persistent cookies (remain for an extended period) to
              track and enhance user experience.
            </p>
            <p>
              4.5 We may engage third parties to track and analyze
              non-personally identifiable usage data to help administer and
              improve the Website.
            </p>

            {/* 5 */}
            <h2>5. Sharing Your Information</h2>
            <p>
              5.1 We do not sell, rent, or trade your personal information to
              third parties for marketing purposes.
            </p>
            <p>5.2 We may share your information in the following cases:</p>
            <ul>
              <li>
                With trusted service providers who assist us in operating our
                business (e.g., payment processors, background verification
                partners), bound by confidentiality obligations
              </li>
              <li>
                When required by law, regulation, legal process, or government
                request
              </li>
              <li>
                To protect the rights, property, or safety of GenieLamp, our
                users, or the public
              </li>
              <li>
                In connection with a merger, acquisition, or sale of assets,
                where your information may be transferred as a business asset
              </li>
            </ul>

            {/* 6 */}
            <h2>6. Data Security</h2>
            <p>
              6.1 All information you provide is stored on secure servers. We
              take commercially reasonable safeguards to protect and preserve the
              integrity and security of your personal information against loss,
              theft, unauthorized access, disclosure, or amendment.
            </p>
            <p>
              6.2 No method of transmission over the internet is 100% secure.
              While we strive to use commercially reasonable means to protect
              your information, we assume no liability for disclosure due to
              errors in transmission or unauthorized third-party access beyond
              our reasonable control.
            </p>
            <p>
              6.3 If we learn of a security breach, we may attempt to notify you
              electronically by posting a notice on the Website or sending an
              email to the address you provided.
            </p>

            {/* 7 */}
            <h2>7. Data Retention</h2>
            <p>
              7.1 We retain personal information for as long as you are an
              active user of our services, and as permitted by applicable law.
            </p>
            <p>
              7.2 Upon termination of your engagement with us, we may retain
              certain information as required for legal, audit, or compliance
              purposes.
            </p>

            {/* 8 */}
            <h2>8. Your Rights</h2>
            <p>
              8.1 You may contact us to request access to, correction of, or
              deletion of your personal information.
            </p>
            <p>
              8.2 You may opt-out of promotional communications at any time by
              emailing us at <strong>hr@agenielamp.com</strong>.
            </p>
            <p>
              8.3 If you notice that the information we hold is incorrect or
              incomplete, please contact us and we will promptly update it.
            </p>

            {/* 9 */}
            <h2>9. Children's Privacy</h2>
            <p>
              9.1 Our Website and Services are not intended for individuals
              under the age of 13. We do not knowingly collect personal
              information from children.
            </p>

            {/* 10 */}
            <h2>10. Third-Party Links</h2>
            <p>
              10.1 The Website may contain links to third-party websites. We do
              not control and are not responsible for the privacy practices of
              these external sites. We encourage you to review the privacy
              policies of any website you visit.
            </p>

            {/* 11 */}
            <h2>11. Changes to This Policy</h2>
            <p>
              11.1 We may update this Privacy Policy from time to time. When we
              do, we will revise the "Last Updated" date at the top.
            </p>
            <p>
              11.2 Your continued use of the Website after any changes
              constitutes your acceptance of the updated Policy.
            </p>
            <p>
              11.3 We encourage you to review this Policy periodically to stay
              informed about how we protect your information.
            </p>

            {/* 12 */}
            <h2>12. Governing Law</h2>
            <p>
              12.1 This Policy shall be governed by and construed in accordance
              with the laws of India. Subject to arbitration, the courts in
              Hyderabad, Telangana shall have exclusive jurisdiction.
            </p>

            {/* 13 */}
            <h2>13. Contact Us</h2>
            <p>
              For any questions, concerns, or requests regarding this Privacy
              Policy, please contact:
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
