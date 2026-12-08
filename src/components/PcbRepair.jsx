
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const services = [
  {
    title: "Component-Level PCB Repair",
    description: "Diagnosis and repair of damaged electronic components directly on circuit boards.",
    items: [
      "Burnt or damaged component assessment",
      "Surface-mount component replacement",
      "Damaged resistor and capacitor replacement",
      "Connector and port repair",
      "Solder joint inspection and repair"
    ]
  },
  {
    title: "Circuit Trace and Connection Repair",
    description: "Troubleshooting damaged electrical pathways and connections on circuit boards.",
    items: [
      "Broken PCB trace repair",
      "Damaged circuit pathway assessment",
      "Pad and connection repair where possible",
      "Solder bridge correction",
      "Electrical continuity testing"
    ]
  },
  {
    title: "Power Circuit Repair",
    description: "Diagnosis of board-level power delivery and startup problems.",
    items: [
      "Power circuit troubleshooting",
      "Voltage testing",
      "Short circuit diagnosis",
      "Damaged power component replacement",
      "Startup and power failure assessment"
    ]
  },
  {
    title: "Liquid and Corrosion Damage",
    description: "Inspection of circuit boards affected by liquid exposure and corrosion.",
    items: [
      "Corrosion inspection",
      "Liquid damage assessment",
      "Affected component identification",
      "Circuit connection inspection",
      "Cleaning and repair where appropriate"
    ]
  },
  {
    title: "Motherboard and Logic Board Repair",
    description: "Board-level troubleshooting for supported computer and electronic devices.",
    items: [
      "Desktop motherboard diagnostics",
      "Laptop logic board assessment",
      "Damaged connector inspection",
      "Power delivery troubleshooting",
      "Component-level fault identification"
    ]
  },
  {
    title: "Electronic Device Board Repair",
    description: "Repair assessment for circuit boards found in common consumer electronics.",
    items: [
      "Gaming console circuit boards",
      "Laptop circuit boards",
      "Computer power circuits",
      "Supported electronic control boards",
      "General PCB fault diagnostics"
    ]
  }
];

const environments = [
  "Desktop computer motherboards",
  "Laptop motherboards and logic boards",
  "Gaming console circuit boards",
  "Electronic power boards",
  "Supported consumer electronics",
  "Small electronic devices",
  "Other supported printed circuit boards"
];

const problems = [
  "Burnt or visibly damaged components",
  "Broken circuit traces",
  "Short circuits",
  "Power failures",
  "Liquid damage and corrosion",
  "Damaged solder joints",
  "Loose or damaged connectors",
  "Voltage irregularities",
  "Intermittent board operation",
  "Device failing to start"
];

const process = [
  {
    title: "Inspection",
    description: "Examine the circuit board for visible damage, corrosion, and component faults."
  },
  {
    title: "Testing",
    description: "Use appropriate electrical testing methods to investigate suspected faults."
  },
  {
    title: "Fault Identification",
    description: "Identify damaged components, broken traces, or other potential causes."
  },
  {
    title: "Repair",
    description: "Repair or replace affected components where technically and economically practical."
  },
  {
    title: "Verification",
    description: "Test the repaired board and verify relevant electrical functions where possible."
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

export default function PcbRepair() {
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
            🔧 PCB <span className="accent">Repair</span>
          </h1>

          <p>
            Advanced board-level repair for damaged electronics. We diagnose and fix
            faults directly on circuit boards.
          </p>

          <div className="hero-buttons center-only">
            <Link to="/" className="btn primary">Return Home</Link>
          </div>

          {/* DETAILS */}
          <div className="hero-details">

            <div className="infrastructure-intro">
              <p>
                PCB (Printed Circuit Board) repair requires precision and technical
                expertise. Instead of automatically replacing an entire device,
                board-level diagnostics can help identify whether an individual
                component or circuit connection can be repaired.
              </p>

              <p>
                We assess circuit boards for damaged components, broken traces,
                short circuits, power failures, and corrosion caused by liquid
                exposure.
              </p>

              <p>
                Repair options depend on the board design, extent of the damage,
                component availability, and whether the affected circuitry can
                be safely accessed and repaired.
              </p>
            </div>

            <h2 className="infrastructure-heading">
              PCB Repair Services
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
              title="Circuit Boards and Devices We Service"
              description="Board-level diagnostic and repair assistance for supported electronic devices."
              items={environments}
            />

            <ServiceSection
              title="Common PCB Problems"
              description="We help investigate electrical, component-level, and physical circuit board faults."
              items={problems}
            />

            <section className="infrastructure-section">
              <h2>Our PCB Repair Process</h2>

              <ol className="installation-process">
                {process.map((step, index) => (
                  <li key={index}>
                    <strong>{step.title}:</strong> {step.description}
                  </li>
                ))}
              </ol>
            </section>

            <section className="infrastructure-cta">
              <h2>Need Circuit Board Repair?</h2>

              <p>
                A faulty circuit board does not always mean the entire device
                needs to be replaced. Component-level diagnostics can help
                determine whether a targeted repair is possible.
              </p>

              <p>
                We assess the damage and explain potential repair options
                before proceeding with any work.
              </p>

              <p>
                Contact Durham Tech Group to discuss your PCB repair.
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
              <h3>Durham Tech Group — PCB Repair</h3>

              <p>
                Helping identify and address circuit board faults in supported
                computers and electronic devices.
              </p>

              <p>
                From damaged components and broken traces to power circuit
                problems, we focus on practical board-level repair options.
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
        </div>
      </div>
    </>
  );
}
