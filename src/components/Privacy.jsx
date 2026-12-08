
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import logo from "../assets/nlogo.png";

const sections = [
  {
    number: "01",
    title: "Information We Collect",
    content: (
      <>
        <p>Depending on how you interact with Durham Tech Group, we may collect:</p>
        <ul>
          <li>Contact details such as your name, email address and phone number.</li>
          <li>Information you provide when requesting an appointment, submitting a review or contacting us.</li>
          <li>Messages and information shared through our website chat service.</li>
          <li>Basic technical information, such as browser, device and website usage information.</li>
          <li>Device information relevant to diagnosing, repairing or supporting your equipment.</li>
        </ul>
        <p>
          We only request information that is reasonably relevant to responding to
          inquiries and providing our services.
        </p>
      </>
    ),
  },
  {
    number: "02",
    title: "How We Use Your Information",
    content: (
      <>
        <p>We may use the information we collect to:</p>
        <ul>
          <li>Respond to questions and service inquiries.</li>
          <li>Schedule and manage repair or service appointments.</li>
          <li>Review and respond to customer feedback.</li>
          <li>Provide technical support, diagnostics and requested services.</li>
          <li>Communicate with you about a service you have requested.</li>
          <li>Maintain website security and improve our services.</li>
        </ul>
        <p>
          We do not intend to use information submitted through our forms for
          unrelated marketing purposes.
        </p>
      </>
    ),
  },
  {
    number: "03",
    title: "Appointment Forms and Customer Reviews",
    content: (
      <>
        <p>
          Our appointment and review forms are processed using <strong>Formspree</strong>,
          a third-party form processing service. When you submit one of these forms,
          the information you enter is transmitted to Formspree so that we can receive
          and respond to your submission.
        </p>
        <p>
          Appointment submissions may include your contact details, requested service,
          preferred appointment information and any message you provide. Review
          submissions may include your name, email, location, rating and review.
        </p>
        <p>
          Reviews are reviewed before being added to our website. We do not intend
          to publish your email address or other private contact details as part of
          a public review.
        </p>
        <p>
          Formspree processes submissions under its own privacy practices. You can
          review them at{" "}
          <a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noreferrer">
            Formspree's Privacy Policy
          </a>.
        </p>
      </>
    ),
  },
  {
    number: "04",
    title: "Website Chat",
    content: (
      <>
        <p>
          Our website uses <strong>Tawk.to</strong> to provide live chat and customer
          communication features. If you use the chat service, information you
          voluntarily provide may include your name, contact details and the
          contents of your messages.
        </p>
        <p>
          The chat provider may also process technical information associated
          with your visit, such as your IP address, browser or device information,
          and chat activity, to operate and support the service.
        </p>
        <p>
          Chat information is processed through Tawk.to and is subject to its
          privacy practices. More information is available in{" "}
          <a href="https://www.tawk.to/privacy-policy/" target="_blank" rel="noreferrer">
            Tawk.to's Privacy Policy
          </a>.
        </p>
      </>
    ),
  },
  {
    number: "05",
    title: "Third-Party Services and Disclosure",
    content: (
      <>
        <p>
          We do not sell your personal information. However, we use third-party
          service providers, including Formspree and Tawk.to, to operate website
          features and receive customer communications.
        </p>
        <p>
          These providers may process information on our behalf in accordance
          with their own privacy policies and service terms. Information may also
          be disclosed where required by law or where reasonably necessary to
          protect our rights, customers or services.
        </p>
        <p>
          We do not control the independent privacy practices of third-party
          providers. We encourage you to review their policies before using
          their services.
        </p>
      </>
    ),
  },
  {
    number: "06",
    title: "Device Repairs and Personal Files",
    content: (
      <>
        <p>
          During diagnostics, repairs or technical support, we may need to access
          certain device settings, files or system information to identify and
          resolve an issue.
        </p>
        <p>
          We aim to access only information reasonably necessary to perform the
          requested work. We do not intentionally copy, disclose or retain
          personal files unless it is necessary for the service and authorized
          by you.
        </p>
        <p>
          Please back up important files before bringing a device in for service.
          Customers should also remove or secure sensitive information where
          practical before providing a device for repair.
        </p>
      </>
    ),
  },
  {
    number: "07",
    title: "Data Security and Retention",
    content: (
      <>
        <p>
          We take reasonable steps to protect the information entrusted to us
          against unauthorized access, disclosure, alteration or loss.
        </p>
        <p>
          Information is retained only for as long as reasonably necessary for
          the purposes described in this policy, to address service matters,
          maintain appropriate business records or meet applicable legal
          requirements.
        </p>
        <p>
          No website, electronic transmission or storage method can be guaranteed
          to be completely secure.
        </p>
      </>
    ),
  },
  {
    number: "08",
    title: "Your Privacy Choices",
    content: (
      <>
        <p>
          You may contact us to ask about the personal information you have
          provided, request a correction, or ask us to delete information where
          we are able to do so and are not required to retain it.
        </p>
        <p>
          Some information may remain with third-party providers or may need to
          be retained for legitimate business or legal purposes. Requests
          involving information held by Formspree or Tawk.to may also need to
          be directed to the relevant provider.
        </p>
      </>
    ),
  },
  {
    number: "09",
    title: "Children's Privacy",
    content: (
      <p>
        Our website and services are not intended to knowingly collect personal
        information from children without appropriate consent. If you believe
        a child has provided us with personal information, please contact us
        so that we can review the matter.
      </p>
    ),
  },
  {
    number: "10",
    title: "Updates to This Policy",
    content: (
      <p>
        We may update this Privacy Policy from time to time to reflect changes
        to our website, services or privacy practices. The updated version
        will be posted on this page with a revised date. We encourage visitors
        to review this page periodically.
      </p>
    ),
  },
];

export default function Privacy() {
  return (
    <>
      <Navbar />

      <div className="top-banner">
        ⚡ Same-Day Repairs &nbsp; • &nbsp; 🛠 Diagnostics &nbsp; • &nbsp; 📍 Serving Ontario
      </div>

      <main className="privacy-page">
        <header className="privacy-hero">
          <div className="privacy-hero-overlay" />
          <div className="privacy-hero-content">
            <span className="privacy-eyebrow">DURHAM TECH GROUP</span>
            <h1>Privacy Policy</h1>
            <p>Your privacy matters. Here's how we handle your information.</p>
          </div>
        </header>

        <section className="privacy-content">
          <div className="privacy-watermark">
            <img src={logo} alt="" aria-hidden="true" />
          </div>

          <div className="privacy-inner">
            <div className="privacy-updated">
              <span className="privacy-status-dot" />
              <span>Last updated: December 7, 2026</span>
            </div>

            <div className="privacy-intro-card">
              <h2>Your information. Your trust. Our responsibility.</h2>
              <p>
                Durham Tech Group respects your privacy. This policy explains
                what information we may collect when you visit our website,
                contact us, submit a form or use our services, and how that
                information is handled.
              </p>
            </div>

            <div className="privacy-sections">
              {sections.map((section) => (
                <article className="privacy-section" key={section.number}>
                  <div className="privacy-section-number">{section.number}</div>
                  <div className="privacy-section-body">
                    <h2>{section.title}</h2>
                    {section.content}
                  </div>
                </article>
              ))}
            </div>

            <div className="privacy-contact-card">
              <div>
                <span className="privacy-eyebrow">HAVE A QUESTION?</span>
                <h2>We're here to help.</h2>
                <p>
                  If you have a question about this policy or a privacy-related
                  request, contact Durham Tech Group.
                </p>
              </div>
              <a className="privacy-contact-button" href="tel:289 803 2141">
                Contact Us <span aria-hidden="true">↗</span>
              </a>
              <p className="privacy-contact-details">
                Durham Tech Group · 289 803 2141
              </p>
            </div>

            <div className="privacy-back-link">
              <Link to="/">← Back to Home</Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="bottom-bar">
        <div className="bottom-bar-inner">
          <div className="top-banner">
            <div>⚡ Same-Day Repairs • 🛠 Diagnostics • 📍 Serving Ontario</div>
            <div className="banner-hours">
              🕒 Mon–Sat: 9AM–8PM • Sun: 10AM–6PM
            </div>
          </div>

          <div className="bottom-bar-right">
            <Link to="/privacypolicy">Privacy Policy</Link>
            <Link to="/terms">Terms and Conditions</Link>
            <a href="/#service-areas">Service Area</a>
            <Link to="/user-agreement">User Agreement</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
