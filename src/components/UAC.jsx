import Navbar from "./Navbar";
import logo from "../assets/nlogo.png";

export default function Uac() {
  return (
    <>
      <Navbar />

      {/* 🔥 HERO BANNER */}
      <div className="policy-hero">
        <div className="policy-hero-overlay" />
        <div className="policy-hero-content">
          <h1>User Agreement</h1>
          <p>Durham Tech Group</p>
        </div>
      </div>

      {/* 🔥 MAIN CONTENT */}
      <section className="policy-page">
        <div className="policy-watermark">
          <img src={logo} alt="logo" />
        </div>

        <div className="container policy-container">

          <p className="policy-intro">
            This User Agreement outlines the acceptable use of services provided by
            Durham Tech Group. By using our services, website, or contacting us,
            you agree to comply with the terms below.
          </p>

          <h3>1. Acceptable Use</h3>
          <p>
            You agree not to use our services for any unlawful, harmful, or abusive
            activities. This includes but is not limited to:
          </p>
          <ul>
            <li>Unauthorized access to systems or networks</li>
            <li>Distribution of malware, viruses, or harmful software</li>
            <li>Any activity that violates applicable laws or regulations</li>
          </ul>

          <h3>2. Customer Responsibilities</h3>
          <p>
            Customers must provide accurate information regarding their devices,
            issues, and service needs. You are responsible for ensuring your data
            is backed up prior to any service.
          </p>

          <h3>3. Device Ownership</h3>
          <p>
            By requesting service, you confirm that you are the legal owner of the
            device or have authorization to request repairs or modifications.
          </p>

          <h3>4. Prohibited Content</h3>
          <p>
            We reserve the right to refuse service if a device contains illegal,
            harmful, or explicit material that violates laws or poses a risk to our
            technicians or systems.
          </p>

          <h3>5. Service Refusal</h3>
          <p>
            Durham Tech Group reserves the right to refuse or discontinue service
            at any time if a client violates this agreement or engages in abusive,
            threatening, or inappropriate behavior.
          </p>

          <h3>6. Limitation of Responsibility</h3>
          <p>
            We are not responsible for any misuse of repaired or configured systems
            after service completion. Responsibility for system use remains with the
            client.
          </p>

          <h3>7. Security & Privacy</h3>
          <p>
            While we take reasonable steps to protect your data and privacy, you
            acknowledge that no system is 100% secure. Use of services is at your
            own risk.
          </p>

          <h3>8. Agreement Updates</h3>
          <p>
            This agreement may be updated at any time without prior notice.
            Continued use of our services constitutes acceptance of any changes.
          </p>

          <h3>9. Contact</h3>
          <p>
            For any questions regarding this agreement:
          </p>
          <p>
            <strong>Durham Tech Group</strong><br />
            📞 2898032141
          </p>

          {/* 🔥 BACK BUTTON */}
          <div style={{ marginTop: "40px" }}>
            <a href="/" className="cta-btn">
              ← Back to Home
            </a>
          </div>

        </div>
      </section>

      {/* 🔥 FOOTER */}
      <div className="bottom-bar">
        <div className="bottom-bar-inner">

          <div className="bottom-bar-left">
            ⚡ Same-Day Repairs • 📞 2898032141 • 🛠 Cheap Diagnostics
          </div>

          <div className="bottom-bar-right">
            <a href="/privacypolicy">Privacy Policy</a>
            <a href="/terms">Terms and Conditions</a>
          </div>

        </div>
      </div>
    </>
  );
}