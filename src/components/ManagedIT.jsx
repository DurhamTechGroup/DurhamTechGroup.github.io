
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ManagedIT() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const services = [
    {
      icon: "💻",
      title: "Computer & Workstation Support",
      description:
        "Keep business computers and workstations running reliably with troubleshooting, maintenance, updates, and technical support.",
    },
    {
      icon: "🌐",
      title: "Network Management",
      description:
        "Support for business networks, routers, switches, Wi-Fi systems, and network connectivity.",
    },
    {
      icon: "🛡️",
      title: "Security & Protection",
      description:
        "Help protect business systems through security updates, malware prevention, access controls, and network security practices.",
    },
    {
      icon: "☁️",
      title: "Cloud & Backup Solutions",
      description:
        "Assistance with cloud services, backup configurations, and data protection strategies to help reduce the risk of data loss.",
    },
    {
      icon: "🔧",
      title: "Ongoing Maintenance",
      description:
        "Routine system maintenance, software updates, performance checks, and troubleshooting to keep technology operating smoothly.",
    },
    {
      icon: "🤝",
      title: "Remote & On-Site Support",
      description:
        "Technical assistance for business users, with remote troubleshooting and on-site service when required.",
    },
  ];

  const process = [
    {
      number: "01",
      title: "Initial Assessment",
      description:
        "We review your existing computers, network infrastructure, software, and business technology requirements.",
    },
    {
      number: "02",
      title: "Customized IT Plan",
      description:
        "We identify priorities and recommend support, maintenance, and security solutions that fit your business.",
    },
    {
      number: "03",
      title: "Setup & Optimization",
      description:
        "We help configure systems, improve existing infrastructure, and address identified technical issues.",
    },
    {
      number: "04",
      title: "Ongoing Support",
      description:
        "We provide continued technical assistance and maintenance based on your agreed service requirements.",
    },
  ];

  return (
    <>
      <Navbar />

      <div className="top-banner">
        ⚡ Same-Day Repairs &nbsp; • &nbsp; 🛠 Cheap Diagnostics &nbsp; • &nbsp; 📍 Serving Ontario
      </div>

      <main className={`managed-page ${loaded ? "managed-loaded" : ""}`}>

        {/* HERO */}
        <section className="managed-hero">
          <div className="managed-hero-content">
            <span className="managed-eyebrow">
              BUSINESS IT SOLUTIONS
            </span>

            <h1>
              Managed IT <span>Services</span>
            </h1>

            <p>
              Reliable technology support for modern businesses.
              We help maintain, troubleshoot, and improve your IT
              infrastructure so your team can focus on what matters.
            </p>

            <div className="managed-hero-actions">
              <button
                type="button"
                className="managed-primary-btn"
                onClick={() =>
                  window.dispatchEvent(new Event("open-contact-popup"))
                }
              >
                Discuss Your IT Needs <span>→</span>
              </button>

              <a href="#managed-services" className="managed-secondary-btn">
                Explore Services
              </a>
            </div>

            <div className="managed-hero-note">
              IT support • Network infrastructure • System maintenance
            </div>
          </div>

          <div className="managed-hero-visual">
            <div className="managed-visual-glow" />
            <div className="managed-visual-card">
              <div className="managed-visual-top">
                <span className="managed-status-dot" />
                BUSINESS IT INFRASTRUCTURE
              </div>

              <div className="managed-server-icon">▤</div>

              <h3>Your Technology. Properly Supported.</h3>

              <div className="managed-visual-line">
                <span>Workstations</span>
                <strong>01</strong>
              </div>
              <div className="managed-visual-line">
                <span>Network Systems</span>
                <strong>02</strong>
              </div>
              <div className="managed-visual-line">
                <span>Security & Backup</span>
                <strong>03</strong>
              </div>
              <div className="managed-visual-line">
                <span>Technical Support</span>
                <strong>04</strong>
              </div>
            </div>
          </div>
        </section>

        {/* INTRO */}
        <section className="managed-intro">
          <div>
            <span className="managed-eyebrow">A BETTER APPROACH TO IT</span>
            <h2>
              Keep Your Business <span>Running Smoothly</span>
            </h2>
          </div>

          <p>
            Managed IT is an ongoing approach to maintaining and supporting
            your business technology. Rather than waiting until something
            breaks, systems can be reviewed, maintained, and improved over
            time. We help businesses address technical problems, maintain
            their infrastructure, and plan for future technology needs.
          </p>
        </section>

        {/* SERVICES */}
        <section className="managed-services" id="managed-services">
          <div className="managed-section-heading">
            <span className="managed-eyebrow">WHAT WE CAN HELP WITH</span>
            <h2>Business IT <span>Services</span></h2>
            <p>
              Practical technology support for the systems your business
              depends on.
            </p>
          </div>

          <div className="managed-service-grid">
            {services.map((service) => (
              <article className="managed-service-card" key={service.title}>
                <div className="managed-service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* BUSINESS PROBLEMS */}
        <section className="managed-problems">
          <div className="managed-problems-content">
            <span className="managed-eyebrow">WHY IT MATTERS</span>
            <h2>
              Technology Problems Can Become <span>Business Problems</span>
            </h2>
            <p>
              Unreliable computers, network interruptions, outdated software,
              and poor backup practices can affect productivity and create
              unnecessary expenses. Ongoing IT support helps identify issues
              and address them before they become larger problems.
            </p>
          </div>

          <div className="managed-problem-list">
            <div><span>01</span> Unexpected system downtime</div>
            <div><span>02</span> Slow or unreliable computers</div>
            <div><span>03</span> Network and connectivity problems</div>
            <div><span>04</span> Security vulnerabilities</div>
            <div><span>05</span> Inadequate backup procedures</div>
            <div><span>06</span> Difficulty managing business technology</div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="managed-process">
          <div className="managed-section-heading">
            <span className="managed-eyebrow">HOW WE WORK</span>
            <h2>A Straightforward <span>IT Support Process</span></h2>
            <p>
              We start by understanding your business and building a support
              approach around your actual requirements.
            </p>
          </div>

          <div className="managed-process-grid">
            {process.map((step) => (
              <article className="managed-process-card" key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="managed-cta">
          <span className="managed-eyebrow">LET'S TALK TECHNOLOGY</span>
          <h2>
            Looking for Reliable <span>IT Support?</span>
          </h2>
          <p>
            Whether you need help maintaining existing systems, improving
            your business network, or planning new IT infrastructure,
            Durham Tech Group can help you explore the right solution.
          </p>

                <div className="hero-buttons center-only">
  <button
    type="button"
    className="nav-btn"
    onClick={() => window.dispatchEvent(new Event("open-contact-popup"))}
  >
    Contact Us
  </button>

            <Link to="/book-appointment" className="managed-secondary-btn">
              Request a Service
            </Link>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bottom-bar">
        <div className="bottom-bar-inner">
          <div className="bottom-bar-left">
            ⚡ Same-Day Repairs   •   🛠 Cheap Diagnostics   •   📍 Serving Ontario
          </div>

          <div className="bottom-bar-right">
            <Link to="/privacypolicy">Privacy Policy</Link>
            <Link to="/terms">Terms and Conditions</Link>
            <a href="/#service-areas">Service Areas</a>
            <Link to="/user-agreement">User Agreement</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
