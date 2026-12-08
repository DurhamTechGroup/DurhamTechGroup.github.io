
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const services = [
  {
    title: "Computer Diagnostics & Troubleshooting",
    description:
      "Computer diagnostics and troubleshooting to identify hardware, software, operating system, and performance issues.",
    items: [
      "Desktop and laptop diagnostics",
      "Computers that will not power on",
      "Slow performance and system freezing",
      "Blue screen errors and unexpected crashes",
      "Startup and boot troubleshooting",
      "Overheating and cooling problems",
      "Hardware failure identification",
      "Operating system troubleshooting",
      "System stability and performance analysis",
    ],
  },
  {
    title: "Desktop & Laptop Hardware Repairs",
    description:
      "Hardware troubleshooting, component replacement, and upgrades for desktop computers and supported laptop models.",
    items: [
      "SSD and hard drive replacement",
      "RAM upgrades and installation",
      "Power supply replacement",
      "Motherboard diagnostics",
      "CPU and GPU troubleshooting",
      "Cooling fan replacement",
      "Thermal paste replacement and cooling maintenance",
      "Desktop component installation",
      "Hardware compatibility assessment",
      "Computer component upgrades",
    ],
  },
  {
    title: "Laptop & Handheld Device Repairs",
    description:
      "Troubleshooting and repair services for common laptop and supported handheld device hardware problems.",
    items: [
      "Laptop screen and display troubleshooting",
      "Keyboard and touchpad issues",
      "Battery and charging diagnostics",
      "Charging port troubleshooting",
      "Power and startup problems",
      "Internal component diagnostics",
      "Device performance troubleshooting",
      "Supported handheld device diagnostics",
      "Hardware replacement and upgrades where supported",
    ],
  },
  {
    title: "Operating Systems & Software Support",
    description:
      "Operating system installation, software troubleshooting, system configuration, and performance optimization.",
    items: [
      "Windows installation and reinstallation",
      "macOS troubleshooting and configuration",
      "Linux installation and troubleshooting",
      "Operating system recovery",
      "Driver installation and troubleshooting",
      "Software installation and configuration",
      "Startup and boot configuration",
      "System updates and compatibility issues",
      "Performance optimization",
      "Operating system error troubleshooting",
    ],
  },
  {
    title: "Virus Removal & Computer Security",
    description:
      "Computer security troubleshooting and removal of common unwanted software, malware, and system threats.",
    items: [
      "Virus and malware scanning",
      "Malware removal and troubleshooting",
      "Adware and unwanted software removal",
      "Browser hijacker troubleshooting",
      "Suspicious pop-up and redirect removal",
      "Security software installation",
      "Firewall and security configuration",
      "System security updates",
      "Basic security and protection recommendations",
    ],
  },
  {
    title: "Data Transfer, Storage & Recovery",
    description:
      "Storage upgrades, data migration, file transfers, and assistance with common data access and storage problems.",
    items: [
      "SSD and hard drive upgrades",
      "Hard drive replacement",
      "Data migration to new storage devices",
      "File transfers between computers",
      "Storage device troubleshooting",
      "External hard drive configuration",
      "Backup configuration",
      "Data access troubleshooting",
      "Operating system and storage migration",
    ],
  },
  {
    title: "Gaming PC & Performance Upgrades",
    description:
      "Desktop gaming computer troubleshooting, hardware upgrades, cooling improvements, and system performance optimization.",
    items: [
      "Gaming PC hardware diagnostics",
      "Graphics card installation and upgrades",
      "RAM and storage upgrades",
      "CPU and GPU temperature troubleshooting",
      "Cooling system improvements",
      "Power supply upgrades",
      "Driver and graphics troubleshooting",
      "System performance optimization",
      "Hardware compatibility assessment",
    ],
  },
  {
    title: "Computer Setup & Technical Support",
    description:
      "Computer installation, configuration, peripheral connectivity, and technical support for residential and small business environments.",
    items: [
      "New desktop and laptop setup",
      "Operating system configuration",
      "Printer and peripheral installation",
      "Monitor and display configuration",
      "Home office computer setup",
      "Network and internet connectivity troubleshooting",
      "Software and application configuration",
      "User account and system configuration",
      "Computer maintenance and support",
    ],
  },
];

const environments = [
  "Desktop computers",
  "Laptop computers",
  "Gaming PCs and custom desktop systems",
  "Windows computers",
  "Apple macOS systems",
  "Linux-based computers",
  "Home computers and personal workstations",
  "Home office environments",
  "Small business computer systems",
  "Supported handheld computing devices",
];

const problems = [
  "Computer will not turn on",
  "Slow startup and poor system performance",
  "Blue screen errors and system crashes",
  "Unexpected shutdowns and restarts",
  "Overheating and loud cooling fans",
  "Broken or malfunctioning laptop displays",
  "Battery and charging problems",
  "Insufficient RAM or storage capacity",
  "Hard drive and SSD issues",
  "Virus, malware, and unwanted software",
  "Operating system and driver errors",
  "Internet and network connectivity problems",
  "Gaming performance and hardware issues",
  "Peripheral and device compatibility problems",
];

const process = [
  {
    title: "Initial Assessment",
    description:
      "Review the computer, reported symptoms, device history, and technical problems to understand the repair requirements.",
  },
  {
    title: "Diagnostics & Troubleshooting",
    description:
      "Investigate hardware, software, operating system, storage, and performance issues to identify the source of the problem.",
  },
  {
    title: "Repair Estimate",
    description:
      "Explain the identified issue, recommended repair, required components, and expected costs before proceeding.",
  },
  {
    title: "Repair & Installation",
    description:
      "Complete approved hardware replacements, component upgrades, software installations, and system configuration.",
  },
  {
    title: "Testing & Verification",
    description:
      "Test system operation, hardware functionality, operating system stability, and overall computer performance.",
  },
  {
    title: "Final Configuration",
    description:
      "Complete system setup, verify required software and peripherals, and return the computer ready for use.",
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

export default function ComputerRepair() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      <Navbar />

      {/* TOP BANNER */}
      <div className="top-banner">
        ⚡ Same-Day Repairs &nbsp; • &nbsp; 🛠 Cheap Diagnostics &nbsp; • &nbsp; 📍 Serving Ontario
      </div>

      {/* HERO */}
      <section className={`hero-pro-2 hero-center-2 ${loaded ? "show-2" : ""}`}>
        <div className="hero-center-content-2">
          <h1>
            Desktops, Laptops, Handhelds{" "}
            <span className="accent">We fix it</span>
          </h1>

          <p>
            Desktop and laptop repair, hardware fixes, upgrades, and full
            system diagnostics — fast, affordable, and done right.
          </p>

          <div className="hero-buttons center-only">

          </div>

          <div className="hero-details">
            <div className="infrastructure-intro">
              <p>
                Durham Tech Group, in partnership with JSolutions,
                provides computer repair, hardware troubleshooting, system
                upgrades, operating system support, and technical services
                for residential customers and small business environments.
              </p>

              <p>
                Computers are essential for work, communication,
                entertainment, and everyday activities. When hardware fails,
                software becomes unstable, or system performance declines,
                proper diagnostics help identify the issue and determine
                the most practical repair solution.
              </p>

              <p>
                Whether you need a hardware upgrade, operating system
                reinstallation, virus removal, data transfer, or complete
                computer diagnostics, we provide practical computer repair
                and technical support services.
              </p>
            </div>

            <div className="infrastructure-heading">
              <h2>Our Computer Repair Services & Capabilities</h2>

              <p>
                Comprehensive computer services covering hardware repairs,
                system upgrades, operating systems, software troubleshooting,
                and technical support.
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
              description="Our services support a variety of personal and business computing devices and operating environments."
              items={environments}
            />

            <ServiceSection
              title="Common Computer Problems We Solve"
              description="We help identify and address common computer hardware, software, operating system, and performance problems."
              items={problems}
            />

            <section className="infrastructure-section">
              <h2>Our Repair Process</h2>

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
              <h2>
                Need Computer Repair or Technical Support?
              </h2>

              <p>
                Whether you're experiencing computer problems, planning a
                hardware upgrade, setting up a new system, or looking for
                technical support, Durham Tech Group can assist with
                your computing requirements.
              </p>

              <p>
                From desktop and laptop diagnostics to hardware replacement,
                operating system support, virus removal, and performance
                upgrades, we offer a broad range of computer repair services.
              </p>

              <p>
                Contact us to discuss your computer issue, review your
                requirements, and arrange a diagnostic assessment.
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
                Professional Computer Repair, IT Support &
                Technical Services.
              </p>

              <p>
                Serving Durham Region & Surrounding Ontario Areas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER — ORIGINAL CODE PRESERVED */}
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
