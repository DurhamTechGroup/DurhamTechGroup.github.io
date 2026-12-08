
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const services = [
  {
    title: "Hardware Diagnostics",
    description: "Identify hardware faults and components that may be affecting system operation.",
    items: [
      "CPU and memory testing",
      "Hard drive and SSD health checks",
      "Graphics card diagnostics",
      "Power supply troubleshooting",
      "Cooling and temperature checks",
      "Motherboard and component inspection"
    ]
  },
  {
    title: "Software and Operating System Diagnostics",
    description: "Investigate software problems that can cause crashes, errors, and unstable performance.",
    items: [
      "Windows troubleshooting",
      "Operating system errors",
      "Application crashes",
      "Driver conflicts",
      "Startup and boot problems",
      "Software compatibility issues"
    ]
  },
  {
    title: "Performance Diagnostics",
    description: "Identify potential causes of slow performance and system instability.",
    items: [
      "Slow startup and shutdown",
      "High CPU and memory usage",
      "Storage performance issues",
      "System freezing and lag",
      "Background process analysis",
      "Performance bottleneck identification"
    ]
  },
  {
    title: "Network Diagnostics",
    description: "Troubleshoot connectivity and network-related computer problems.",
    items: [
      "Wi-Fi connection problems",
      "Ethernet connectivity issues",
      "Slow network performance",
      "DNS and connection errors",
      "Router and adapter troubleshooting",
      "Local network communication issues"
    ]
  },
  {
    title: "Power and Boot Diagnostics",
    description: "Investigate computers that fail to start, restart unexpectedly, or lose power.",
    items: [
      "Computer will not turn on",
      "Unexpected shutdowns",
      "Boot failures",
      "Power-related instability",
      "Startup error messages",
      "System restart problems"
    ]
  },
  {
    title: "Security and System Health Checks",
    description: "Review system health and identify potential security-related problems.",
    items: [
      "Malware and virus checks",
      "Unwanted software detection",
      "Suspicious background activity",
      "System update issues",
      "Security configuration review",
      "General system health assessment"
    ]
  }
];

const environments = [
  "Desktop computers",
  "Laptop computers",
  "Gaming PCs",
  "Custom-built computers",
  "Business workstations",
  "Home office systems",
  "Windows computers",
  "Supported macOS systems",
  "Linux systems"
];

const problems = [
  "Computer running slowly",
  "Frequent crashes and freezing",
  "Blue screen errors",
  "Computer will not boot",
  "Unexpected shutdowns",
  "High temperatures and overheating",
  "Unusual hardware noises",
  "Network connection problems",
  "Software and driver conflicts",
  "Low storage or memory availability",
  "Malware and suspicious activity"
];

const process = [
  {
    title: "Inspection",
    description: "Review the computer, reported symptoms, and overall system condition."
  },
  {
    title: "Testing",
    description: "Run appropriate hardware, software, and performance checks."
  },
  {
    title: "Analysis",
    description: "Evaluate the results and identify the likely source of the problem."
  },
  {
    title: "Report",
    description: "Explain the findings, recommended solutions, and potential repair costs."
  },
  {
    title: "Next Steps",
    description: "Discuss repair or maintenance options before proceeding with additional work."
  }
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

export default function Diagnostics() {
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
            🧪 System <span className="accent">Diagnostics</span>
          </h1>

          <p>
            Accurate diagnostics to identify hardware and software issues quickly.
            Know exactly what’s wrong before any repair begins.
          </p>

          <div className="hero-buttons center-only">
            <Link to="/" className="btn primary">Return Home</Link>
          </div>

          <div className="hero-details">

            <div className="infrastructure-intro">
              <p>
                Proper diagnostics are the foundation of every repair. We
                investigate hardware, software, performance, and connectivity
                issues to help identify the underlying cause rather than
                simply treating the symptoms.
              </p>

              <p>
                A structured diagnostic process can help avoid unnecessary
                component replacements and provide a clearer understanding
                of what is affecting your computer.
              </p>

              <p>
                Once testing is complete, we explain the findings and discuss
                possible solutions before any additional repair work begins.
              </p>
            </div>

            <h2 className="infrastructure-heading">
              Computer Diagnostic Services
            </h2>

            {services.map((service, index) => (
              <ServiceSection
                key={index}
                title={service.title}
                description={service.description}
                items={service.items}
              />
            ))}

            <ServiceSection
              title="Devices and Systems We Diagnose"
              description="Diagnostic assistance for common personal and business computing environments."
              items={environments}
            />

            <ServiceSection
              title="Common Computer Problems"
              description="We help investigate a wide range of hardware, software, performance, and connectivity issues."
              items={problems}
            />

            <section className="infrastructure-section">
              <h2>Our Diagnostic Process</h2>

              <ol className="installation-process">
                {process.map((step, index) => (
                  <li key={index}>
                    <strong>{step.title}:</strong> {step.description}
                  </li>
                ))}
              </ol>
            </section>

            <section className="infrastructure-cta">
              <h2>Find Out What's Wrong With Your Computer</h2>

              <p>
                Avoid guessing which component or software issue is causing
                problems. Proper diagnostics can help narrow down the cause
                before you spend money on repairs.
              </p>

              <p>
                We assess the reported symptoms, test relevant components,
                and explain the findings in straightforward terms.
              </p>

              <p>
                Contact Durham Tech Group to arrange a computer diagnostic.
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
              <h3>Durham Tech Group — System Diagnostics</h3>

              <p>
                Helping individuals and businesses identify computer
                hardware, software, performance, and network problems.
              </p>

              <p>
                Our diagnostic approach focuses on identifying the likely
                cause of an issue and explaining practical next steps.
              </p>

              <p>
                Serving Durham Region and surrounding Ontario communities.
              </p>
            </section>

          </div>
        </div>
      </section>

      <div className="bottom-bar">
        <div className="bottom-bar-inner">
          <div className="top-banner">
            <div>⚡ Same-Day Repairs • 🛠 Cheap Diagnostics • 📍 Serving Ontario</div>
            <div className="banner-hours">🕒 Mon–Sat: 9AM–8PM • Sun: 10AM–6PM</div>
          </div>
        </div>
      </div>
    </>
  );
}
