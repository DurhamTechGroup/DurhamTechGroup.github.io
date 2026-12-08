
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const services = [
  {
    title: "Screen Replacement and Repair",
    description: "Repair assistance for damaged, cracked, or unresponsive phone screens.",
    items: [
      "Cracked screen replacement",
      "Unresponsive touchscreens",
      "Display problems and visual defects",
      "Screen flickering and display issues",
      "Screen inspection and assessment"
    ]
  },
  {
    title: "Battery Replacement",
    description: "Address battery problems that affect everyday phone use.",
    items: [
      "Battery replacement",
      "Rapid battery drain",
      "Unexpected shutdowns",
      "Battery health assessment",
      "Charging and battery performance issues"
    ]
  },
  {
    title: "Charging Port Repairs",
    description: "Troubleshooting charging problems and damaged charging connections.",
    items: [
      "Charging port inspection",
      "Loose charging connections",
      "Intermittent charging",
      "Phone not charging",
      "Charging cable connection issues"
    ]
  },
  {
    title: "Water and Liquid Damage",
    description: "Assessment of phones exposed to moisture or liquid.",
    items: [
      "Liquid damage inspection",
      "Corrosion assessment",
      "Power and startup problems after exposure",
      "Charging problems following liquid exposure",
      "Hardware condition assessment"
    ]
  },
  {
    title: "Speaker, Microphone and Audio",
    description: "Troubleshooting common phone audio and communication problems.",
    items: [
      "Speaker replacement where supported",
      "Microphone troubleshooting",
      "Low or distorted audio",
      "Call audio problems",
      "Earpiece and loudspeaker issues"
    ]
  },
  {
    title: "Software and Performance",
    description: "Help resolving software issues and everyday performance problems.",
    items: [
      "Slow phone performance",
      "Operating system troubleshooting",
      "App crashes and software errors",
      "Storage and space management",
      "Device setup and configuration"
    ]
  }
];

const environments = [
  "Apple iPhone devices",
  "Samsung Galaxy phones",
  "Google Pixel phones",
  "Other Android smartphones",
  "Older and newer smartphone models",
  "Personal and business mobile devices"
];

const problems = [
  "Cracked or shattered screens",
  "Touchscreen not responding",
  "Battery draining too quickly",
  "Phone not charging",
  "Damaged charging ports",
  "Water or liquid exposure",
  "Speaker and microphone failures",
  "Phone will not turn on",
  "Slow performance",
  "Software errors and crashes"
];

const process = [
  {
    title: "Initial Assessment",
    description: "Review the phone model, reported symptoms, and visible condition."
  },
  {
    title: "Diagnostics",
    description: "Inspect the relevant hardware and software to identify the likely cause."
  },
  {
    title: "Repair Planning",
    description: "Explain the available repair options, replacement parts, and estimated costs."
  },
  {
    title: "Repair",
    description: "Complete the agreed repair using compatible parts where available."
  },
  {
    title: "Testing",
    description: "Check relevant functions such as the display, charging, audio, and general operation."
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

export default function PhoneRepair() {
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
            📱 Phone <span className="accent">Repair</span>
          </h1>

          <p>
            Screen replacements, battery issues, charging problems, and more.
            Fast and affordable mobile repairs.
          </p>

          <div className="hero-buttons center-only">
            <Link to="/" className="btn primary">Return Home</Link>
          </div>

          <div className="hero-details">

            <div className="infrastructure-intro">
              <p>
                Smartphones are an essential part of everyday life, and hardware
                problems can make them difficult or impossible to use. From cracked
                screens to charging failures, we help diagnose and address common
                mobile device issues.
              </p>

              <p>
                We provide repair assistance for iPhone, Samsung, and other major
                smartphone brands, with service options depending on the device
                model and availability of compatible replacement parts.
              </p>

              <p>
                Whether your phone has a damaged display, poor battery life, or
                software problems, we can help assess the issue and explain the
                available repair options.
              </p>
            </div>

            <h2 className="infrastructure-heading">
              Phone Repair Services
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
              title="Phone Brands and Devices We Service"
              description="Repair assistance for popular smartphone manufacturers and models."
              items={environments}
            />

            <ServiceSection
              title="Common Phone Problems"
              description="We help troubleshoot a variety of hardware, charging, battery, and software issues."
              items={problems}
            />

            <section className="infrastructure-section">
              <h2>Our Phone Repair Process</h2>

              <ol className="installation-process">
                {process.map((step, index) => (
                  <li key={index}>
                    <strong>{step.title}:</strong> {step.description}
                  </li>
                ))}
              </ol>
            </section>

            <section className="infrastructure-cta">
              <h2>Need Your Phone Repaired?</h2>

              <p>
                A damaged phone does not necessarily mean you need to replace
                the entire device. Many common problems can be assessed for
                repair.
              </p>

              <p>
                Repair availability depends on the phone model, condition,
                replacement part availability, and type of damage.
              </p>

              <p>
                Contact Durham Tech Group to discuss your phone repair.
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
              <h3>Durham Tech Group — Phone Repair</h3>

              <p>
                Helping customers troubleshoot and repair common smartphone
                hardware and software problems.
              </p>

              <p>
                From screen and battery issues to charging and performance
                problems, we provide practical mobile repair assistance.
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
