
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const services = [
  {
    title: "PlayStation Repair",
    description: "Troubleshooting and repair assistance for PlayStation consoles.",
    items: [
      "PlayStation 5 repair",
      "PlayStation 4 repair",
      "Power and startup problems",
      "Overheating and cooling issues",
      "HDMI and display problems",
      "Disc drive troubleshooting"
    ]
  },
  {
    title: "Xbox Repair",
    description: "Repair and troubleshooting for Xbox gaming systems.",
    items: [
      "Xbox Series X repair",
      "Xbox Series S repair",
      "Xbox One repair",
      "Power and startup problems",
      "Overheating and fan issues",
      "HDMI and display problems",
      "Disc drive troubleshooting"
    ]
  },
  {
    title: "HDMI and Display Repairs",
    description: "Diagnosis of video output problems and damaged display connections.",
    items: [
      "HDMI port inspection",
      "Damaged HDMI connector assessment",
      "No signal troubleshooting",
      "Intermittent display issues",
      "Display output diagnostics"
    ]
  },
  {
    title: "Cooling and Overheating",
    description: "Help addressing heat-related problems that can affect console performance.",
    items: [
      "Internal dust cleaning",
      "Fan inspection and troubleshooting",
      "Cooling system assessment",
      "Thermal condition inspection",
      "Unexpected shutdown troubleshooting"
    ]
  },
  {
    title: "Disc Drive and Hardware Issues",
    description: "Troubleshooting common physical and mechanical console problems.",
    items: [
      "Disc not reading",
      "Disc drive not accepting discs",
      "Unusual mechanical noises",
      "Controller connection troubleshooting",
      "Hardware fault assessment"
    ]
  },
  {
    title: "Power and System Troubleshooting",
    description: "Diagnosis of consoles that fail to start, shut down unexpectedly, or behave inconsistently.",
    items: [
      "Console will not turn on",
      "Unexpected shutdowns",
      "Power connection issues",
      "Startup and boot problems",
      "General hardware diagnostics"
    ]
  }
];

const environments = [
  "PlayStation 5",
  "PlayStation 4",
  "Xbox Series X",
  "Xbox Series S",
  "Xbox One",
  "Other supported gaming consoles",
  "Home gaming setups",
  "Entertainment and media setups"
];

const problems = [
  "Console will not power on",
  "Console shuts down unexpectedly",
  "Overheating and excessive heat",
  "Loud or unusual fan noise",
  "HDMI port or display failure",
  "No signal on television or monitor",
  "Disc drive not reading games",
  "Disc stuck inside console",
  "Slow startup or boot problems",
  "Intermittent hardware issues"
];

const process = [
  {
    title: "Initial Assessment",
    description: "Discuss the symptoms and inspect the console for visible damage or other issues."
  },
  {
    title: "Diagnostics",
    description: "Test relevant hardware and identify possible causes of the problem."
  },
  {
    title: "Repair Planning",
    description: "Explain the recommended repair options and any parts that may be required."
  },
  {
    title: "Repair",
    description: "Complete the agreed repair or maintenance work where parts and service are available."
  },
  {
    title: "Testing",
    description: "Check power, display output, cooling, and relevant functions after the repair."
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

export default function ConsoleRepair() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => setLoaded(true), []);

  return (
    <>
      <Navbar />

      {/* TOP BANNER */}
      <div className="top-banner">
        ⚡ Same-Day Repairs • 🛠 Cheap Diagnostics • 📍 Serving Ontario
      </div>

      {/* HERO */}
      <section className={`hero-pro-2 hero-center-2 ${loaded ? "show-2" : ""}`}>
        <div className="hero-center-content-2">

          <h1>
            🎮 Console <span className="accent">Repair</span>
          </h1>

          <p>
            We repair PlayStation, Xbox, and other gaming consoles — from
            overheating issues to power failures and hardware faults.
          </p>

          <div className="hero-buttons center-only">
            <Link to="/" className="btn primary">Return Home</Link>
          </div>

          {/* DETAILS */}
          <div className="hero-details">

            <div className="infrastructure-intro">
              <p>
                Gaming consoles can develop hardware and performance problems
                over time. Issues such as overheating, damaged HDMI ports,
                power failures, and disc drive faults can interfere with
                everyday gaming.
              </p>

              <p>
                We provide console diagnostics and repair assistance to help
                identify the cause of the issue and determine the appropriate
                repair options.
              </p>

              <p>
                Whether your console will not turn on, displays no picture,
                or makes unusual noises, a proper assessment is the first
                step toward getting it working again.
              </p>
            </div>

            <h2 className="infrastructure-heading">
              Gaming Console Repair Services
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
              title="Consoles and Systems We Support"
              description="Troubleshooting and repair assistance for popular home gaming systems."
              items={environments}
            />

            <ServiceSection
              title="Common Console Problems"
              description="We help diagnose a range of hardware, power, cooling, and display-related issues."
              items={problems}
            />

            <section className="infrastructure-section">
              <h2>Our Console Repair Process</h2>

              <ol className="installation-process">
                {process.map((step, index) => (
                  <li key={index}>
                    <strong>{step.title}:</strong> {step.description}
                  </li>
                ))}
              </ol>
            </section>

            <section className="infrastructure-cta">
              <h2>Need Your Gaming Console Repaired?</h2>

              <p>
                Don't let a faulty console keep you away from your favourite
                games. We can help assess the issue and explain the available
                repair options.
              </p>

              <p>
                Repair availability depends on the console model, fault,
                replacement parts, and condition of the system.
              </p>

              <p>
                Contact Durham Tech Group to discuss your console repair.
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
              <h3>Durham Tech Group — Console Repair</h3>

              <p>
                Helping gamers troubleshoot and repair common PlayStation,
                Xbox, and gaming console problems.
              </p>

              <p>
                From overheating and power issues to HDMI and hardware faults,
                we aim to provide practical repair solutions.
              </p>

              <p>
                Serving Durham Region and surrounding Ontario communities.
              </p>
            </section>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <div className="bottom-bar">
        <div className="bottom-bar-inner">
          <div className="top-banner">
            <div>⚡ Same-Day Repairs • 🛠 Cheap Diagnostics • 📍 Serving Ontario</div>
            <div className="banner-hours">🕒 Mon–Sat: 9AM–8PM • Sun: 10AM–6PM</div>
          </div>

          <div className="bottom-bar-right">
            <Link to="/privacypolicy">Privacy Policy</Link>
            <Link to="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </>
  );
}
