
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const services = [
  {
    title: "Solid State Drive (SSD) Upgrades",
    description:
      "Storage upgrades designed to improve computer startup times, application loading, file access, and overall system responsiveness.",
    items: [
      "Hard drive to SSD replacement",
      "SATA SSD installation",
      "NVMe M.2 SSD installation",
      "SSD capacity upgrades",
      "Storage compatibility assessment",
      "Operating system migration",
      "Existing drive data migration",
      "Boot drive configuration",
      "SSD installation and testing",
      "Storage performance troubleshooting",
    ],
  },
  {
    title: "Memory (RAM) Upgrades",
    description:
      "Memory upgrades to improve multitasking, application performance, and system responsiveness.",
    items: [
      "Desktop RAM installation",
      "Laptop memory upgrades",
      "DDR4 memory upgrades",
      "DDR5 memory upgrades",
      "RAM capacity expansion",
      "Memory compatibility assessment",
      "Memory configuration and verification",
      "Dual-channel memory configuration where supported",
      "Memory troubleshooting",
      "System memory testing",
    ],
  },
  {
    title: "Graphics Card (GPU) Upgrades",
    description:
      "Graphics hardware upgrades for gaming, content creation, workstation applications, and improved visual performance.",
    items: [
      "Desktop graphics card installation",
      "GPU replacement and upgrades",
      "Graphics card compatibility assessment",
      "PCIe slot compatibility checks",
      "Power supply capacity assessment",
      "GPU driver installation",
      "Graphics performance troubleshooting",
      "Display output configuration",
      "GPU temperature and cooling assessment",
      "Post-installation graphics testing",
    ],
  },
  {
    title: "Processor (CPU) Upgrades",
    description:
      "Processor upgrades for supported desktop systems to improve computing performance and processing capabilities.",
    items: [
      "Desktop CPU replacement",
      "Processor compatibility assessment",
      "Socket and motherboard compatibility checks",
      "CPU generation compatibility checks",
      "Thermal paste application",
      "CPU cooler compatibility assessment",
      "Cooling performance evaluation",
      "BIOS compatibility checks",
      "Processor installation and configuration",
      "Post-upgrade stability testing",
    ],
  },
  {
    title: "Power Supply & Electrical Component Upgrades",
    description:
      "Power supply upgrades and component compatibility assessments for desktop computers and custom-built systems.",
    items: [
      "Desktop power supply replacement",
      "PSU wattage and capacity assessment",
      "Power supply compatibility checks",
      "Modular power supply installation",
      "Graphics card power requirements assessment",
      "Power connector compatibility checks",
      "Cable organization and management",
      "Power-related hardware troubleshooting",
      "System power stability testing",
    ],
  },
  {
    title: "Cooling System & Thermal Improvements",
    description:
      "Cooling upgrades and thermal maintenance to help manage operating temperatures and maintain system stability.",
    items: [
      "CPU air cooler upgrades",
      "Supported liquid cooling installations",
      "Desktop cooling fan replacement",
      "Additional case fan installation",
      "Thermal paste replacement",
      "CPU temperature troubleshooting",
      "GPU temperature assessment",
      "Airflow optimization",
      "Cooling system compatibility checks",
      "Post-installation temperature testing",
    ],
  },
  {
    title: "Gaming PC & Custom Computer Upgrades",
    description:
      "Hardware upgrades and component improvements for gaming computers, custom desktop systems, and performance workstations.",
    items: [
      "Gaming PC hardware upgrades",
      "Graphics card performance upgrades",
      "CPU and motherboard compatibility assessment",
      "RAM and storage expansion",
      "Power supply upgrades",
      "Cooling and airflow improvements",
      "Case and component compatibility checks",
      "Gaming performance optimization",
      "Hardware bottleneck assessment",
      "System stability and performance testing",
    ],
  },
  {
    title: "Operating System & Storage Migration",
    description:
      "System migration and configuration services when replacing storage devices or upgrading computer hardware.",
    items: [
      "Operating system migration to SSD",
      "Windows installation and configuration",
      "Existing system data migration",
      "Drive cloning where supported",
      "Boot configuration",
      "Driver installation and updates",
      "Storage partition configuration",
      "Operating system activation assistance",
      "Post-migration system testing",
      "Data integrity verification",
    ],
  },
];

const environments = [
  "Desktop computers",
  "Laptop computers",
  "Gaming PCs and custom desktop systems",
  "Windows-based computers",
  "Apple macOS systems where hardware upgrades are supported",
  "Linux-based computers",
  "Home computers and personal workstations",
  "Small business computer systems",
  "Home office environments",
  "Performance and workstation computers",
];

const problems = [
  "Slow startup and boot times",
  "Insufficient RAM for everyday applications",
  "Slow hard drives and storage performance",
  "Long application loading times",
  "Gaming performance limitations",
  "Low graphics performance",
  "Insufficient storage capacity",
  "High CPU and GPU temperatures",
  "Overheating and thermal throttling",
  "Power supply limitations",
  "Hardware compatibility concerns",
  "System struggling with multitasking",
  "Outdated or aging computer components",
  "Performance limitations during demanding workloads",
];

const process = [
  {
    title: "System Assessment",
    description:
      "Evaluate existing hardware, system specifications, performance limitations, and the intended use of the computer.",
  },
  {
    title: "Compatibility Analysis",
    description:
      "Check motherboard, processor, memory, storage, graphics card, power supply, and physical component compatibility.",
  },
  {
    title: "Upgrade Recommendations",
    description:
      "Identify suitable upgrade options based on performance requirements, compatibility, and available budget.",
  },
  {
    title: "Hardware Installation",
    description:
      "Install approved components, complete required connections, and configure upgraded hardware.",
  },
  {
    title: "System Configuration",
    description:
      "Configure storage, install drivers, verify operating system functionality, and optimize system settings where appropriate.",
  },
  {
    title: "Testing & Verification",
    description:
      "Test upgraded components, check system stability, verify temperatures, and confirm the completed upgrades are functioning correctly.",
  },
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

export default function Upgrades() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      <Navbar />

      {/* 🔥 TOP BANNER */}
      <div className="top-banner">
        ⚡ Same-Day Repairs &nbsp; • &nbsp; 🛠 Cheap Diagnostics &nbsp; • &nbsp; 📍 Serving Ontario
      </div>

      {/* 🔥 HERO - PRESERVED FOR BLURRED BACKGROUND */}
      <section className={`hero-pro-2 hero-center-2 ${loaded ? "show-2" : ""}`}>
        <div className="hero-center-content-2">

          <h1>
            ⚡ Computer <span className="accent">Upgrades</span>
          </h1>

          <p>
            Improve your computer's performance with hardware upgrades.
            From SSD and RAM installations to graphics cards, processors,
            and cooling improvements, we help extend the life of your system.
          </p>

          <div className="hero-buttons center-only">
            <Link to="/" className="btn primary">
              Return Home
            </Link>
          </div>

          <div className="hero-details">

            <div className="infrastructure-intro">
              <h2>Professional Computer Hardware Upgrades</h2>

              <p>
                Durham Tech Group, in partnership with JSolutions
                , provides computer hardware upgrades, component
                installation, system improvements, and technical support
                for residential customers and small business environments.
              </p>

              <p>
                As computers age, hardware limitations can affect
                performance, multitasking, application loading times,
                gaming capabilities, and overall system responsiveness.
                Upgrading compatible components can improve performance
                without necessarily replacing the entire computer.
              </p>

              <p>
                Whether you need additional memory, faster storage,
                improved graphics performance, a processor upgrade,
                or better cooling, we help identify compatible
                components and complete the installation.
              </p>
            </div>

            <div className="infrastructure-heading">
              <h2>Our Computer Upgrade Services & Capabilities</h2>

              <p>
                Comprehensive hardware upgrade services covering storage,
                memory, graphics, processors, cooling systems, and
                computer performance improvements.
              </p>
            </div>

            {services.map((service) => (
              <ServiceSection
                key={service.title}
                title={service.title}
                description={service.description}
                items={service.items}
              />
            ))}

            <ServiceSection
              title="Supported Devices & Computing Environments"
              description="Our upgrade services support a variety of desktop, laptop, gaming, and workstation environments, depending on hardware compatibility."
              items={environments}
            />

            <ServiceSection
              title="Common Computer Performance Problems We Address"
              description="We help identify hardware limitations and performance issues that may benefit from compatible component upgrades."
              items={problems}
            />

            <section className="infrastructure-section">
              <h2>Our Upgrade Process</h2>

              <ol className="installation-process">
                {process.map((step, index) => (
                  <li key={step.title}>
                    <strong>
                      {index + 1}. {step.title}:
                    </strong>{" "}
                    {step.description}
                  </li>
                ))}
              </ol>
            </section>

            <section className="infrastructure-cta">
              <h2>Ready to Upgrade Your Computer?</h2>

              <p>
                Whether your computer needs more memory, faster storage,
                improved graphics performance, or a complete hardware
                refresh, Durham Tech Group can help assess your system
                and identify suitable upgrade options.
              </p>

              <p>
                From SSD installations and RAM upgrades to graphics cards,
                processors, power supplies, and cooling improvements,
                we offer a range of computer hardware upgrade services.
              </p>

              <p>
                Contact us to discuss your computer, review hardware
                compatibility, and arrange an upgrade assessment.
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

            <div className="infrastructure-branding">
              <h3>Durham Tech Group</h3>

              <p>In Partnership with JSolutions</p>

              <p>
                Professional Computer Upgrades, Hardware Installation
                & Technical Services.
              </p>

              <p>
                Serving Durham Region & Surrounding Ontario Areas.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 🔥 FOOTER - ORIGINAL CODE PRESERVED */}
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

          <div className="bottom-bar-right">
            <Link to="/privacypolicy">Privacy Policy</Link>
            <Link to="/terms">Terms and Conditions</Link>
            <a href="/#service-areas">Service Area</a>
            <Link to="/user-agreement">User Agreement</Link>
          </div>

        </div>
      </div>
    </>
  );
}
