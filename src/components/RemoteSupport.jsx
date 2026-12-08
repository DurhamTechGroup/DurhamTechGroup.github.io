
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const services = [
  {
    title: "Remote Software Troubleshooting",
    items: [
      "Software errors, crashes, and application problems",
      "Windows configuration and operating system issues",
      "Driver installation and update problems",
      "Program installation, setup, and compatibility issues",
    ],
  },
  {
    title: "Virus and Malware Assistance",
    items: [
      "Malware and unwanted software troubleshooting",
      "Suspicious pop-ups and browser redirects",
      "Security software configuration",
      "Guidance with removing unwanted applications",
    ],
  },
  {
    title: "System Optimization",
    items: [
      "Slow computer and performance troubleshooting",
      "Startup application management",
      "Windows settings and configuration",
      "Storage and software cleanup assistance",
    ],
  },
  {
    title: "Email and Application Setup",
    items: [
      "Email account configuration and troubleshooting",
      "Software installation and configuration",
      "Printer and peripheral software setup",
      "Account synchronization and application settings",
    ],
  },
  {
    title: "Remote Access Software",
    items: [
      "AnyDesk remote desktop sessions",
      "TeamViewer remote assistance",
      "Other compatible remote support applications",
      "Guidance with downloading and setting up remote access software",
    ],
  },
];

const environments = [
  "Windows desktop computers",
  "Windows laptops and notebooks",
  "Supported software and applications",
  "Email and productivity applications",
  "Compatible remote desktop environments",
  "Home and small-business computer systems",
];

const problems = [
  "Software crashes and error messages",
  "Slow system performance",
  "Driver and Windows update issues",
  "Virus and malware concerns",
  "Email and application configuration problems",
  "Internet and network configuration issues",
  "Installation and compatibility errors",
  "General computer troubleshooting",
];

const process = [
  "Contact us and explain the issue you are experiencing",
  "We determine whether the problem can be handled remotely",
  "A suitable remote support application, such as AnyDesk or TeamViewer, is selected",
  "You download or open the application and provide the connection details when ready",
  "We connect only after you approve the remote session",
  "The issue is investigated and troubleshooting is performed with your permission",
  "We verify the results and explain any remaining issues or recommended next steps",
];

function ServiceSection({ title, description, items }) {
  return (
    <section className="infrastructure-section">
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default function RemoteSupport() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => setLoaded(true), []);

  return (
    <>
      <Navbar />

      <div className="top-banner">
        ⚡ Same-Day Repairs • 🛠 Cheap Diagnostics • 📍 Serving Ontario
      </div>

      <section className={`hero-pro-2 hero-center-2 ${loaded ? "show-2" : ""}`}>
        <div className="hero-center-content-2">
          <h1>
            💻 Remote <span className="accent">Support</span>
          </h1>

          <p>
            Convenient remote computer assistance for software issues,
            troubleshooting, system configuration, and more — without requiring
            an on-site visit.
          </p>

          <div className="hero-buttons center-only">
            <Link to="/" className="btn primary">
              Return Home
            </Link>
          </div>

          <div className="hero-details">
            <div className="infrastructure-intro">
              <p>
                Get help with computer problems without having to bring your
                device into a repair shop. Remote support allows us to
                troubleshoot compatible computers through an internet
                connection using secure remote desktop applications.
              </p>

              <p>
                We can use tools such as AnyDesk and TeamViewer to view your
                screen and, with your permission, control your computer to
                investigate and resolve supported software issues.
              </p>

              <p>
                Remote assistance is suitable for many software-related
                problems. Hardware failures, damaged components, and certain
                network or connectivity issues may require an in-person
                assessment.
              </p>
            </div>

            <div className="infrastructure-heading">
              <h2>Remote Support Services</h2>
              <p>
                Troubleshooting and technical assistance for a range of
                computer and software problems.
              </p>
            </div>

            {services.map((service, index) => (
              <ServiceSection
                key={index}
                title={service.title}
                items={service.items}
              />
            ))}

            <ServiceSection
              title="Supported Devices and Environments"
              description="Remote assistance is available for compatible systems and software."
              items={environments}
            />

            <ServiceSection
              title="Common Problems We Help With"
              items={problems}
            />

            <section className="infrastructure-section">
              <h2>How Remote Support Works</h2>
              <ol className="installation-process">
                {process.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </section>

            <section className="infrastructure-section">
              <h2>Remote Access Tools We Use</h2>

              <p>
                We can work with commonly used remote desktop applications,
                depending on your device and the type of support required.
              </p>

              <ul>
                <li>
                  <strong>AnyDesk:</strong> Remote desktop access for
                  troubleshooting, configuration, and software assistance.
                </li>
                <li>
                  <strong>TeamViewer:</strong> Remote assistance for viewing
                  and controlling compatible computers with your approval.
                </li>
                <li>
                  <strong>Other compatible tools:</strong> Alternative remote
                  support applications may be used when appropriate.
                </li>
              </ul>

              <p>
                You remain in control of the connection. Remote access should
                only be enabled when you are ready, and you can end the session
                at any time. Never share passwords, banking details, or
                verification codes during a remote support session.
              </p>
            </section>

            <section className="infrastructure-cta">
              <h2>Need Help With Your Computer?</h2>
              <p>
                Contact us with a description of the issue. We can determine
                whether remote support is suitable and help you get connected.
              </p>
              <p>
                Remote support availability depends on your device, internet
                connection, and the nature of the problem.
              </p>
             
          <div className="hero-buttons center-only">
  <button
    type="button"
    className="nav-btn"
    onClick={() => window.dispatchEvent(new Event("open-contact-popup"))}
  >
    Contact Us
  </button>
</div>
            </section>

            <section className="infrastructure-branding">
              <h3>Durham Tech Group</h3>
              <p>
                Practical computer support, remote troubleshooting, and
                technical assistance serving customers across Ontario.
              </p>
            </section>
          </div>
        </div>
      </section>

      <div className="bottom-bar">
        <div className="bottom-bar-inner">
          <div className="top-banner">
            <div>
              ⚡ Same-Day Repairs • 🛠 Cheap Diagnostics • 📍 Serving Ontario
            </div>
            <div className="banner-hours">
              🕒 Mon–Sat: 9AM–8PM • Sun: 10AM–6PM
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
