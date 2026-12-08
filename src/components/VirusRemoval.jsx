
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const services = [
  {
    title: "Virus & Malware Detection",
    description:
      "Malware detection and security troubleshooting to identify malicious software, suspicious activity, and potential system infections.",
    items: [
      "Computer virus detection",
      "Trojan and worm identification",
      "Spyware and keylogger detection",
      "Ransomware detection and assessment",
      "Adware and potentially unwanted program detection",
      "Browser hijacker identification",
      "Cryptominer detection",
      "Suspicious background process analysis",
      "Malicious file and application identification",
    ],
  },
  {
    title: "Malware Removal & System Cleaning",
    description:
      "Removal of identified malicious software and unwanted applications to help restore normal system operation.",
    items: [
      "Virus and malware removal",
      "Trojan and spyware removal",
      "Adware and unwanted program removal",
      "Browser hijacker removal",
      "Malicious browser extension removal",
      "Suspicious application cleanup",
      "Malicious startup entry removal",
      "Scheduled task and persistence cleanup",
      "Security software-assisted malware removal",
      "Post-removal system scanning",
    ],
  },
  {
    title: "Browser Security & Privacy",
    description:
      "Troubleshooting browser-related threats, unwanted redirects, suspicious extensions, and potentially compromised browser settings.",
    items: [
      "Browser redirect troubleshooting",
      "Malicious extension removal",
      "Unwanted pop-up and notification removal",
      "Search engine and homepage restoration",
      "Suspicious browser setting investigation",
      "Adware and tracking software cleanup",
      "Browser security configuration",
      "Cookie and browsing data cleanup",
      "Safe browsing configuration",
    ],
  },
  {
    title: "Startup & Persistent Malware Troubleshooting",
    description:
      "Investigation of suspicious programs, startup entries, background services, and other mechanisms that may allow malware to remain active.",
    items: [
      "Windows startup program investigation",
      "Suspicious registry entry analysis",
      "Scheduled task investigation",
      "Unwanted background service identification",
      "Malicious process troubleshooting",
      "Startup folder inspection",
      "Suspicious DLL and executable investigation",
      "Persistence mechanism analysis",
      "System configuration restoration",
    ],
  },
  {
    title: "Operating System Security & Recovery",
    description:
      "Operating system troubleshooting and recovery assistance following malware infections and security incidents.",
    items: [
      "Windows security troubleshooting",
      "macOS security troubleshooting",
      "Linux malware and security investigation",
      "Windows Defender configuration",
      "Security update installation",
      "System file integrity checks",
      "Operating system repair",
      "Startup and boot troubleshooting",
      "System restoration and recovery assistance",
      "Operating system reinstallation when necessary",
    ],
  },
  {
    title: "Ransomware & Security Incident Assistance",
    description:
      "Initial assessment and technical assistance for systems affected by ransomware, suspicious encryption activity, and potential security incidents.",
    items: [
      "Ransomware infection assessment",
      "Suspicious file encryption investigation",
      "Identification of affected files and directories",
      "Malicious process isolation where appropriate",
      "Security incident troubleshooting",
      "Backup availability assessment",
      "Data recovery options assessment",
      "System containment and recovery planning",
      "Post-incident security recommendations",
    ],
  },
  {
    title: "Computer Protection & Security Configuration",
    description:
      "Security configuration and preventative maintenance to help reduce exposure to common malware and computer security threats.",
    items: [
      "Antivirus installation and configuration",
      "Windows Defender configuration",
      "Firewall configuration",
      "Operating system security updates",
      "Browser security configuration",
      "Startup application review",
      "Basic account security recommendations",
      "Security software updates",
      "Backup and recovery planning",
      "General computer security assessment",
    ],
  },
];

const environments = [
  "Windows desktop computers",
  "Windows laptop computers",
  "Apple macOS systems",
  "Linux distributions",
  "Gaming PCs and custom desktop systems",
  "Home computers and personal workstations",
  "Small business computer environments",
  "Home office systems",
  "Custom-built and dual-boot computers",
];

const problems = [
  "Random pop-ups and suspicious advertisements",
  "Browser redirects and unwanted search results",
  "Unknown programs appearing on the computer",
  "Unusually high CPU or GPU usage",
  "Slow computer performance and freezing",
  "Antivirus software unexpectedly disabled",
  "Suspicious background processes",
  "Unknown startup applications",
  "Unwanted browser extensions",
  "Frequent security warnings and alerts",
  "Programs opening or running unexpectedly",
  "Suspicious network activity",
  "Files becoming inaccessible or encrypted",
  "Repeated malware detections",
];

const process = [
  {
    title: "Initial Security Assessment",
    description:
      "Review reported symptoms, suspicious activity, security warnings, and the computer's operating environment to determine the scope of the issue.",
  },
  {
    title: "Malware Detection & Analysis",
    description:
      "Perform security scans and investigate suspicious applications, files, processes, browser extensions, and startup entries.",
  },
  {
    title: "Threat Isolation",
    description:
      "Where appropriate, isolate affected systems or suspicious processes to reduce the risk of further activity during investigation.",
  },
  {
    title: "Malware Removal & Cleanup",
    description:
      "Remove identified malicious software, unwanted applications, and suspicious system entries using appropriate security tools and procedures.",
  },
  {
    title: "System Repair & Verification",
    description:
      "Check system operation, security software, startup behavior, browser settings, and operating system integrity following cleanup.",
  },
  {
    title: "Security Configuration",
    description:
      "Review system protection, install available security updates, configure appropriate security tools, and provide recommendations to reduce reinfection risks.",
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

export default function VirusRemoval() {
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

      {/* 🔥 HERO */}
      <section className={`hero-pro-2 hero-center-2 ${loaded ? "show-2" : ""}`}>
        <div className="hero-center-content-2">

          <h1>
            ⚠️ Virus & Malware <span className="accent">Detected?</span>
          </h1>

          <p>
            Popups, slow performance, unknown programs, or high CPU usage?
            Your system may be infected. We help identify and remove viruses,
            malware, spyware, and other unwanted threats.
          </p>

          <div className="hero-buttons center-only">
            <Link to="/" className="btn primary">
              Return Home
            </Link>
          </div>

          {/* 🔴 WARNING */}
          <div className="virus-warning">
            ⚠️ Warning: Infected systems can expose passwords, banking
            information, and personal data. Avoid entering sensitive
            information on a potentially compromised device.
          </div>

          <div className="hero-details">

            <div className="infrastructure-intro">
              <h2>Professional Virus & Malware Removal Services</h2>

              <p>
                Durham Tech Group, in partnership with JSolutions
                , provides computer security troubleshooting,
                malware detection, virus removal, and operating system
                recovery assistance for residential customers and small
                business environments.
              </p>

              <p>
                Malware infections can affect system performance, compromise
                personal information, interfere with normal computer
                operation, and create unwanted background activity.
                Identifying the source of an infection is an important
                step toward restoring system stability and security.
              </p>

              <p>
                Whether you are experiencing browser redirects, suspicious
                applications, repeated malware detections, or unusual
                system behavior, we provide practical malware
                troubleshooting and computer security services.
              </p>
            </div>

            <div className="infrastructure-heading">
              <h2>Our Virus Removal & Security Services</h2>

              <p>
                Computer security services covering malware detection,
                threat removal, browser cleanup, operating system recovery,
                and preventative security configuration.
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
              title="Supported Operating Systems & Environments"
              description="Our security troubleshooting services support a variety of personal and business computing environments."
              items={environments}
            />

            <ServiceSection
              title="Common Malware & Security Problems We Address"
              description="We help identify and investigate common signs of malware infections, unwanted software, and suspicious computer activity."
              items={problems}
            />

            <section className="infrastructure-section">
              <h2>Our Malware Removal Process</h2>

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
              <h2>Think Your Computer Is Infected?</h2>

              <p>
                Whether you're experiencing suspicious pop-ups, unusual
                computer activity, malware detections, or possible security
                issues, Durham Tech Group can help investigate the problem.
              </p>

              <p>
                From virus and malware removal to browser cleanup, system
                troubleshooting, and security configuration, we offer a
                range of computer security services.
              </p>

              <p>
                Contact us to discuss your situation and arrange a
                diagnostic assessment.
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
                Professional Virus Removal, Malware Cleanup &
                Computer Security Services.
              </p>

              <p>
                Serving Durham Region & Surrounding Ontario Areas.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 🔥 FOOTER */}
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
