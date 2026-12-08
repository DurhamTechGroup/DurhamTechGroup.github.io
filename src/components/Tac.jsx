
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import logo from "../assets/nlogo.png";

const sections = [
  {
    number: "01",
    title: "Services",
    content: (
      <p>
        Durham Tech Group provides IT and technology services, including
        diagnostics, computer and electronics repair, maintenance, upgrades,
        networking, technical support and consulting for residential and
        commercial clients. The scope of each service may vary depending on
        the equipment, technical requirements and agreed work.
      </p>
    ),
  },
  {
    number: "02",
    title: "Diagnostics and Estimates",
    content: (
      <p>
        A diagnostic assessment may be required before a repair or service
        can be completed. Estimates are based on the information and findings
        available at the time. If additional problems are discovered, the
        scope, price or estimated completion time may change. We will
        communicate significant changes before proceeding with additional work.
      </p>
    ),
  },
  {
    number: "03",
    title: "Payment Terms",
    content: (
      <p>
        Payment is due upon completion of the agreed services unless another
        arrangement has been confirmed in writing. Any applicable service
        charges, parts costs or additional fees will be communicated as part
        of the estimate or service agreement. Outstanding balances may result
        in services being paused or equipment being withheld where permitted
        by applicable law.
      </p>
    ),
  },
  {
    number: "04",
    title: "Customer Data and Backups",
    content: (
      <p>
        Customers are responsible for maintaining backups of important files
        and personal information before submitting equipment for service.
        Although reasonable care is taken when handling devices, repairs,
        diagnostics, software changes and hardware failures can involve a risk
        of data loss or corruption. Please tell us about any important data
        or special handling requirements before work begins.
      </p>
    ),
  },
  {
    number: "05",
    title: "Repairs and Equipment Condition",
    content: (
      <>
        <p>
          We take reasonable care when diagnosing and servicing equipment.
          However, customers acknowledge that electronic devices may have
          existing or hidden issues that can affect repair results.
        </p>
        <p>Examples may include:</p>
        <ul>
          <li>Pre-existing hardware or software defects.</li>
          <li>Damage or failures unrelated to the requested service.</li>
          <li>Manufacturer defects or component failure.</li>
          <li>Additional faults discovered during disassembly or testing.</li>
        </ul>
        <p>
          We will communicate relevant findings and discuss available options
          when additional issues are identified.
        </p>
      </>
    ),
  },
  {
    number: "06",
    title: "Warranty",
    content: (
      <p>
        Certain repairs or services may include a limited warranty. Coverage,
        duration and applicable conditions depend on the specific repair,
        replacement part or service provided. Any applicable warranty details
        will be communicated at the time of service. Manufacturer warranties
        and third-party product warranties remain subject to their own terms.
      </p>
    ),
  },
  {
    number: "07",
    title: "On-Site Services",
    content: (
      <p>
        For on-site work, customers must provide safe and reasonable access
        to the work area, equipment and any required facilities. Work may be
        delayed, paused or rescheduled if conditions are unsafe, access is
        unavailable or the site is not ready. Any additional costs resulting
        from delays or changes will be discussed before proceeding where
        reasonably possible.
      </p>
    ),
  },
  {
    number: "08",
    title: "Appointments and Cancellations",
    content: (
      <p>
        Appointment requests are subject to confirmation and availability.
        Customers should contact us as early as possible if they need to
        reschedule or cancel. Any cancellation or missed-appointment fees
        will be communicated in advance where applicable.
      </p>
    ),
  },
  {
    number: "09",
    title: "Limitation of Liability",
    content: (
      <p>
        Nothing in these Terms is intended to exclude or limit any rights or
        remedies that cannot legally be excluded or limited under applicable
        law. To the extent permitted by law, Durham Tech Group is not
        responsible for indirect or consequential losses arising from a
        service, including loss of revenue, business interruption or data
        loss, except where such liability cannot legally be limited.
      </p>
    ),
  },
  {
    number: "10",
    title: "Changes to These Terms",
    content: (
      <p>
        Durham Tech Group may update these Terms and Conditions from time
        to time to reflect changes to our services, business practices or
        applicable requirements. The current version will be posted on this
        page. Any terms applicable to a specific service may also be confirmed
        separately in writing.
      </p>
    ),
  },
  {
    number: "11",
    title: "Contact Information",
    content: (
      <>
        <p>
          If you have questions about these Terms and Conditions or a service
          provided by Durham Tech Group, please contact us.
        </p>
        <p>
          <strong>Durham Tech Group</strong>
          <br />
          Phone: <a href="tel:2898032141">289-803-2141</a>
        </p>
      </>
    ),
  },
];

export default function Tac() {
  return (
    <>
      <Navbar />

      <div className="top-banner">
        ⚡ Same-Day Repairs &nbsp; • &nbsp; 🛠 Diagnostics &nbsp; • &nbsp; 📍 Serving Ontario
      </div>

      <main className="policy-modern-page">
        <header className="policy-modern-hero">
          <div className="policy-modern-hero-overlay" />
          <div className="policy-modern-hero-content">
            <span className="policy-modern-eyebrow">DURHAM TECH GROUP</span>
            <h1>Terms &amp; Conditions</h1>
            <p>Clear expectations. Reliable service. Professional support.</p>
          </div>
        </header>

        <section className="policy-modern-content">
          <div className="policy-modern-watermark">
            <img src={logo} alt="" aria-hidden="true" />
          </div>

          <div className="policy-modern-inner">
            <div className="policy-modern-updated">
              <span className="policy-modern-status-dot" />
              <span>Last updated: December 7, 2026</span>
            </div>

            <div className="policy-modern-intro">
              <h2>Our service terms</h2>
              <p>
                These Terms and Conditions govern the use of services provided
                by Durham Tech Group. By requesting, booking or proceeding
                with a service, you acknowledge these terms. Additional
                service-specific conditions or estimates may be provided
                separately.
              </p>
            </div>

            <div className="policy-modern-sections">
              {sections.map((section) => (
                <article className="policy-modern-section" key={section.number}>
                  <div className="policy-modern-number">{section.number}</div>
                  <div className="policy-modern-section-body">
                    <h2>{section.title}</h2>
                    {section.content}
                  </div>
                </article>
              ))}
            </div>

            <div className="policy-modern-contact">
              <div>
                <span className="policy-modern-eyebrow">NEED ASSISTANCE?</span>
                <h2>Questions about our terms?</h2>
                <p>
                  Contact Durham Tech Group if you need clarification
                  before booking or proceeding with a service.
                </p>
              </div>

              <a className="policy-modern-contact-button" href="tel:2898032141">
                Contact Us <span aria-hidden="true">↗</span>
              </a>

              <p className="policy-modern-contact-details">
                Durham Tech Group · 289-803-2141
              </p>
            </div>

            <div className="policy-modern-back">
              <Link to="/">← Back to Home</Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="bottom-bar">
        <div className="bottom-bar-inner">
          <div className="bottom-bar-left">
            ⚡ Same-Day Repairs • 📞 289-803-2141 • 🛠 Diagnostics
          </div>

          <div className="bottom-bar-right">
            <Link to="/privacypolicy">Privacy Policy</Link>
            <Link to="/terms">Terms and Conditions</Link>
            <Link to="/user-agreement">User Agreement</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
