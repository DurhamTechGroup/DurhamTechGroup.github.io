
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const services = [
  {
    title: "Tablet Screen Repair",
    description: "Repair assistance for cracked, damaged, or unresponsive tablet displays.",
    items: [
      "Cracked screen replacement",
      "Damaged display assessment",
      "Unresponsive touchscreens",
      "Display flickering and visual issues",
      "Screen condition inspection"
    ]
  },
  {
    title: "Battery Replacement",
    description: "Troubleshooting battery problems that affect tablet usability.",
    items: [
      "Battery replacement where supported",
      "Rapid battery drain",
      "Unexpected shutdowns",
      "Battery performance assessment",
      "Charging and power issues"
    ]
  },
  {
    title: "Charging Port Repairs",
    description: "Diagnosis of charging issues and damaged charging connections.",
    items: [
      "Charging port inspection",
      "Loose charging connections",
      "Intermittent charging",
      "Tablet not charging",
      "Charging cable compatibility issues"
    ]
  },
  {
    title: "Software and Performance",
    description: "Help resolving common tablet software and performance issues.",
    items: [
      "Slow tablet performance",
      "Operating system troubleshooting",
      "App crashes and software errors",
      "Storage management",
      "Device configuration and setup"
    ]
  },
  {
    title: "Audio and Hardware Issues",
    description: "Assessment of common tablet hardware and audio problems.",
    items: [
      "Speaker troubleshooting",
      "Microphone issues",
      "Power button problems",
      "Connectivity issues",
      "General hardware diagnostics"
    ]
  },
  {
    title: "Device Setup and Support",
    description: "Assistance configuring and maintaining tablets for personal or business use.",
    items: [
      "Initial device setup",
      "Account and application configuration",
      "Data transfer assistance",
      "Software updates",
      "General tablet troubleshooting"
    ]
  }
];

const environments = [
  "Apple iPad",
  "Samsung Galaxy Tab",
  "Other Android tablets",
  "Personal tablets",
  "Business tablets",
  "Wi-Fi tablets",
  "Cellular-enabled tablets"
];

const problems = [
  "Cracked or shattered screens",
  "Touchscreen not responding",
  "Battery draining quickly",
  "Tablet not charging",
  "Damaged charging ports",
  "Slow performance",
  "Applications crashing",
  "Operating system errors",
  "Speaker and microphone problems",
  "Tablet will not turn on"
];

const process = [
  {
    title: "Initial Assessment",
    description: "Review the tablet model, symptoms, and visible condition."
  },
  {
    title: "Diagnostics",
    description: "Inspect the relevant hardware and software to identify the issue."
  },
  {
    title: "Repair Planning",
    description: "Discuss repair options, compatible parts, and expected costs."
  },
  {
    title: "Repair",
    description: "Complete the agreed repair where parts and service are available."
  },
  {
    title: "Testing",
    description: "Check the display, touch functionality, charging, and other relevant features."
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

export default function TabletRepair() {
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
            📲 Tablet <span className="accent">Repair</span>
          </h1>

          <p>
            Tablet repairs for screens, batteries, and performance issues.
            Reliable service for all major brands.
          </p>

          <div className="hero-buttons center-only">
            <Link to="/" className="btn primary">Return Home</Link>
          </div>

          <div className="hero-details">

            <div className="infrastructure-intro">
              <p>
                Tablets are used for work, entertainment, communication, and
                everyday tasks. When a screen breaks, a battery fails, or
                performance slows down, it can interrupt how you use your device.
              </p>

              <p>
                We provide tablet diagnostics and repair assistance for iPads,
                Samsung tablets, and other supported Android devices.
              </p>

              <p>
                From display and charging problems to software issues, we can
                help identify the cause and explain the available repair options.
              </p>
            </div>

            <h2 className="infrastructure-heading">
              Tablet Repair Services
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
              title="Tablet Brands and Devices We Service"
              description="Repair and troubleshooting assistance for common tablet platforms."
              items={environments}
            />

            <ServiceSection
              title="Common Tablet Problems"
              description="We help diagnose hardware, battery, charging, and software-related issues."
              items={problems}
            />

            <section className="infrastructure-section">
              <h2>Our Tablet Repair Process</h2>

              <ol className="installation-process">
                {process.map((step, index) => (
                  <li key={index}>
                    <strong>{step.title}:</strong> {step.description}
                  </li>
                ))}
              </ol>
            </section>

            <section className="infrastructure-cta">
              <h2>Need Your Tablet Repaired?</h2>

              <p>
                Whether your tablet has a damaged screen, battery problems,
                or software issues, we can help assess the device.
              </p>

              <p>
                Repair options depend on the tablet model, type of damage,
                and availability of compatible replacement parts.
              </p>

              <p>
                Contact Durham Tech Group to discuss your tablet repair.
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
              <h3>Durham Tech Group — Tablet Repair</h3>

              <p>
                Helping customers troubleshoot and repair common tablet
                hardware and software problems.
              </p>

              <p>
                From iPad screen issues to Android tablet performance
                problems, we provide practical repair assistance.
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

          <div className="bottom-bar-right">
            <Link to="/privacypolicy">Privacy Policy</Link>
            <Link to="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </>
  );
}
