
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const services = [
  {
    title: "Home Networking & Network Configuration",
    description:
      "Residential network design, installation, configuration, and troubleshooting for reliable connectivity throughout your home.",
    items: [
      "Home network design and installation",
      "Router, modem, and gateway installation",
      "Network switch installation and configuration",
      "Wi-Fi setup and optimization",
      "Wireless access point installation",
      "Mesh Wi-Fi system installation and configuration",
      "IP addressing and subnet configuration",
      "DHCP and DNS configuration",
      "Network security and password configuration",
      "Guest network setup and segmentation",
      "Smart TV, gaming console, and device connectivity",
      "Home office network configuration",
      "Network troubleshooting and performance optimization",
      "Network upgrades and expansions",
    ],
  },
  {
    title: "Residential Structured Cabling & Ethernet",
    description:
      "Professional Ethernet and structured cabling installations for homes, renovations, new construction, and home offices.",
    items: [
      "Cat5e, Cat6, and Cat6A Ethernet cable installation",
      "Ethernet network drops and wall outlets",
      "Cable routing through walls, ceilings, and accessible spaces",
      "Patch panel installation and termination",
      "Wall plate and keystone jack installation",
      "Network cable termination and testing",
      "Cable identification and labeling",
      "Residential network rack and cabinet organization",
      "Centralized home networking infrastructure",
      "New installations, expansions, and retrofits",
    ],
  },
  {
    title: "Fibre Optic & Telecommunications",
    description:
      "Residential telecommunications infrastructure and connectivity support for fibre, coaxial, and high-speed internet systems.",
    items: [
      "Fibre optic infrastructure routing and installation",
      "Residential fibre distribution infrastructure",
      "Fibre enclosure and termination infrastructure",
      "Coaxial cable installation (RG6 / RG59)",
      "Cable television and internet wiring",
      "Modem and ISP equipment connectivity",
      "Coaxial distribution and cable organization",
      "Telecommunications wiring and infrastructure",
      "Existing cable replacements and upgrades",
      "High-speed internet infrastructure support",
    ],
  },
  {
    title: "Low-Voltage & Multi-Conductor Wiring",
    description:
      "Residential low-voltage wiring and communications infrastructure for connected devices, control systems, and specialized electronics.",
    items: [
      "Multi-conductor cable installation",
      "Low-voltage control wiring",
      "Signal and communications cabling",
      "Equipment and device interconnections",
      "Residential control wiring infrastructure",
      "Doorbell and communication wiring",
      "Cable routing through walls and ceilings",
      "Infrastructure for specialized electronic systems",
      "Existing wiring expansions and replacements",
    ],
  },
  {
    title: "Smart Home & Building Automation Infrastructure",
    description:
      "Wiring and network infrastructure supporting modern smart-home technology and connected residential systems.",
    items: [
      "Smart-home network infrastructure",
      "Low-voltage control wiring",
      "Smart device connectivity",
      "Sensor and device wiring infrastructure",
      "Controller and equipment interconnections",
      "Network connectivity for automation equipment",
      "Smart lighting network connectivity",
      "Communications wiring for building control systems",
      "Infrastructure preparation for automation systems",
      "Residential system expansions and upgrades",
    ],
  },
  {
    title: "Home Security Cameras & CCTV",
    description:
      "Residential surveillance infrastructure, including IP cameras, PoE systems, and traditional CCTV installations.",
    items: [
      "IP security camera installation and mounting",
      "PoE camera infrastructure",
      "Indoor and outdoor surveillance cabling",
      "Cat5e, Cat6, and Cat6A camera connections",
      "Network video recorder (NVR) installation",
      "Digital video recorder (DVR) infrastructure",
      "Camera positioning and coverage planning",
      "Remote viewing and network connectivity configuration",
      "Camera system expansions and upgrades",
      "Surveillance network connectivity",
      "Camera equipment organization and troubleshooting",
    ],
  },
  {
    title: "Residential Access Control & Intercom Systems",
    description:
      "Low-voltage wiring and network connectivity for residential entry, communication, and security systems.",
    items: [
      "Door access system infrastructure",
      "Access control cabling",
      "Card reader and keypad wiring",
      "Video doorbell installation infrastructure",
      "Intercom and entry communication wiring",
      "Low-voltage device connections",
      "Network connectivity for security equipment",
      "Equipment and controller interconnections",
      "Existing system upgrades and expansions",
    ],
  },
  {
    title: "Home Audio/Video & Entertainment Infrastructure",
    description:
      "Connectivity and cable infrastructure for home entertainment, displays, audio systems, and network-connected devices.",
    items: [
      "Television and display mounting infrastructure",
      "Home theatre connectivity",
      "HDMI and audio/video cabling",
      "Network-connected entertainment equipment",
      "Streaming device and smart TV connectivity",
      "Audio/video signal distribution",
      "Multi-room entertainment connectivity",
      "Equipment mounting and cable management",
      "Home office and entertainment room wiring",
    ],
  },
  {
    title: "Residential Cable Management & Infrastructure",
    description:
      "Organized cable routing and infrastructure installation to keep residential networking systems accessible and maintainable.",
    items: [
      "Cable routing through walls and ceilings",
      "Ethernet and telecommunications pathway installation",
      "Conduit and raceway installation",
      "Overhead and accessible cable routing",
      "Cable support and management systems",
      "Residential network cabinet installation",
      "Modem, router, and switch organization",
      "Centralized wiring and distribution points",
      "Cable labeling and identification",
      "Infrastructure preparation for renovations and new construction",
    ],
  },
  {
    title: "Network Design, Configuration & Technical Support",
    description:
      "Advanced networking support to configure, integrate, and troubleshoot residential and home-office network environments.",
    items: [
      "IP addressing and subnet design",
      "VLAN planning and implementation",
      "Layer 2 and Layer 3 networking",
      "Routing and switching configuration",
      "Wireless network planning and optimization",
      "Firewall and network security configuration",
      "DHCP, DNS, and network services",
      "Network topology development",
      "Network simulation and planning using Cisco Packet Tracer",
      "Secure remote administration and troubleshooting using SSH and PuTTY",
      "Network performance analysis",
      "Infrastructure documentation and configuration support",
    ],
  },
];

const environments = [
  "Single-family homes",
  "Townhouses and condominiums",
  "Apartments and multi-unit residential buildings",
  "New residential construction",
  "Home renovations and remodeling projects",
  "Home offices and remote work environments",
  "Basements and finished living spaces",
  "Residential entertainment rooms",
  "Smart homes and connected properties",
  "Residential security and surveillance systems",
  "Property management and rental properties",
];

const problems = [
  "Slow or unreliable home internet",
  "Weak Wi-Fi signals and dead zones",
  "Frequent wireless disconnections",
  "Poor connectivity in upper floors or basements",
  "Insufficient Ethernet connections",
  "Disorganized or exposed network cabling",
  "Network congestion and inconsistent performance",
  "Incorrect router or network configuration",
  "Smart devices failing to connect",
  "Gaming and streaming connectivity issues",
  "CCTV cameras losing network connectivity",
  "Outdated or damaged residential wiring",
  "Insufficient network infrastructure for new devices",
];

const process = [
  {
    title: "Home Assessment",
    description:
      "Evaluate the property layout, existing wiring, network equipment, connectivity requirements, and installation locations.",
  },
  {
    title: "Planning & Design",
    description:
      "Determine equipment placement, cable routes, Wi-Fi coverage requirements, network architecture, and installation methods.",
  },
  {
    title: "Infrastructure Installation",
    description:
      "Install Ethernet cabling, network outlets, pathways, equipment mounting, and required residential communications infrastructure.",
  },
  {
    title: "Termination & Configuration",
    description:
      "Complete cable termination, router and switch configuration, wireless setup, device connectivity, and network security configuration.",
  },
  {
    title: "Testing & Verification",
    description:
      "Test network connections, verify Wi-Fi coverage, inspect installations, and troubleshoot any identified connectivity issues.",
  },
  {
    title: "Final Organization",
    description:
      "Organize equipment, label connections, manage cabling, and verify the completed installation.",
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

export default function Networking() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      <Navbar />

      <div className="top-banner">
        🏠 Residential Networking &nbsp; • &nbsp;
        🌐 Home Infrastructure &nbsp; • &nbsp;
        📍 Durham Region, Ontario
      </div>

      <section
        className={`hero-pro-2 hero-center-2 ${loaded ? "show-2" : ""}`}
      >
        <div className="hero-center-content-2">

          <h1>
            🌐 Residential Network, Communications
            <span className="accent">
              {" "} & Home Infrastructure Services
            </span>
          </h1>

          <p>
            Professional home networking, structured Ethernet cabling,
            fibre infrastructure, Wi-Fi installations, CCTV systems,
            smart-home connectivity, and residential low-voltage services.
          </p>

          <div className="hero-buttons center-only">
            <Link to="/" className="btn primary">
              Return Home
            </Link>
          </div>

          <div className="hero-details">

            <div className="infrastructure-intro">
              <h2>
                Professional Residential Networking & Infrastructure
              </h2>

              <p>
                Durham Tech Group, in partnership with JSolutions
               , provides residential networking, structured
                cabling, telecommunications, low-voltage installation,
                and technical infrastructure services for homeowners,
                residential properties, and home office environments.
              </p>

              <p>
                Modern homes depend on reliable network connectivity,
                properly installed communications wiring, and integrated
                electronic systems. From high-speed internet and wireless
                coverage to security cameras and smart-home technology,
                properly designed infrastructure helps ensure everything
                operates reliably.
              </p>

              <p>
                Whether you need additional Ethernet connections,
                improved Wi-Fi coverage, residential fibre infrastructure,
                CCTV installation, or a complete home network setup,
                we provide practical connectivity and infrastructure
                solutions.
              </p>
            </div>

            <div className="infrastructure-heading">
              <h2>Our Residential Services & Capabilities</h2>

              <p>
                Comprehensive residential infrastructure services
                covering network installation, structured cabling,
                communications wiring, connectivity, and integrated
                home technologies.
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
              title="Residential Applications"
              description="Our services support a variety of residential properties and installation environments."
              items={environments}
            />

            <ServiceSection
              title="Common Residential Network Problems We Solve"
              description="We help identify and address common home networking, cabling, and connectivity issues."
              items={problems}
            />

            <section className="infrastructure-section">
              <h2>Our Installation Process</h2>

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
                Need Residential Networking or Infrastructure Services?
              </h2>

              <p>
                Whether you're a homeowner, landlord, property manager,
                or planning a residential renovation, Durham Tech Group
                can assist with your networking and communications
                infrastructure requirements.
              </p>

              <p>
                From Ethernet installations and Wi-Fi optimization to
                CCTV systems, fibre infrastructure, smart-home connectivity,
                and complete residential network installations, we offer
                a broad range of technical services.
              </p>

              <p>
                Contact us to discuss your project, review your
                requirements, and arrange an assessment.
              </p>

              <div className="hero-buttons center-only">
                <Link to="/" className="btn primary">
                  Contact Durham Tech Group
                </Link>
              </div>
            </section>

            <div className="infrastructure-branding">
              <h3>Durham Tech Group</h3>

              <p>In Partnership with JSolutions</p>

              <p>
                Professional Residential IT, Network,
                Communications & Infrastructure Solutions.
              </p>

              <p>
                Serving Durham Region & Surrounding Ontario Areas.
              </p>
            </div>

          </div>
        </div>
      </section>

      <div className="bottom-bar">
        <div className="bottom-bar-inner">

          <div className="top-banner">
            <div>
              🏠 Residential Networking • Ethernet Installation •
              Home Infrastructure
            </div>

            <div className="banner-hours">
              📍 Serving Durham Region & Surrounding Ontario Areas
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
