
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const services = [
  {
    title: "Business Networking & Network Engineering",
    description:
      "Complete network infrastructure design, installation, configuration, and troubleshooting for business and commercial environments.",
    items: [
      "Full office and commercial network installations",
      "Cisco networking and network configuration",
      "Router, firewall, and gateway installation",
      "Managed and unmanaged network switch configuration",
      "VLAN implementation and network segmentation",
      "IP addressing and subnetting",
      "DHCP and DNS configuration",
      "Static and dynamic routing",
      "Wireless access point installation and configuration",
      "Multi-floor and multi-building network connectivity",
      "Network topology planning and documentation",
      "Network troubleshooting and performance optimization",
      "Network expansions, upgrades, and modernization",
      "Server, workstation, printer, and POS connectivity",
    ],
  },
  {
    title: "Structured Cabling & Data Infrastructure",
    description:
      "Professional structured cabling installations for new construction, commercial renovations, offices, and existing facilities.",
    items: [
      "Cat5e, Cat6, and Cat6A cable installation",
      "Structured data and telecommunications cabling",
      "Network drops and data outlet installations",
      "Patch panel installation and termination",
      "Cable identification, labeling, and organization",
      "Horizontal and vertical cable distribution",
      "Server room and network rack organization",
      "Cable pathway and infrastructure preparation",
      "New installations, expansions, and retrofits",
      "Cable testing and connectivity verification",
    ],
  },
  {
    title: "Fibre Optic & Telecommunications",
    description:
      "Installation and infrastructure support for fibre optic, coaxial, and telecommunications systems.",
    items: [
      "Fibre optic cable installation and routing",
      "Indoor and outdoor fibre infrastructure",
      "Fibre backbone and distribution cabling",
      "Fibre enclosures and termination infrastructure",
      "Coaxial cable installation (RG6 / RG59)",
      "Telecommunications and communications wiring",
      "Coaxial distribution systems",
      "Communications room infrastructure",
      "Cable termination, identification, and organization",
      "Existing infrastructure upgrades and replacements",
    ],
  },
  {
    title: "Low-Voltage & Multi-Conductor Wiring",
    description:
      "Low-voltage communications and control wiring for commercial, industrial, and specialized applications.",
    items: [
      "Multi-conductor cable installation",
      "Low-voltage control wiring",
      "Signal and communications cabling",
      "Equipment and system interconnections",
      "Control panel wiring infrastructure",
      "Communications infrastructure",
      "Cable routing through walls, ceilings, and mechanical spaces",
      "Infrastructure for specialized electronic systems",
      "New installations and existing system expansions",
    ],
  },
  {
    title: "Building Automation Systems (BAS)",
    description:
      "Low-voltage infrastructure and wiring support for Building Automation Systems and integrated building control environments.",
    items: [
      "BAS cabling and infrastructure",
      "Multi-conductor control wiring",
      "Sensor and device wiring",
      "Controller and equipment interconnections",
      "Communications wiring for building control systems",
      "Cable routing and pathway installation",
      "Infrastructure preparation for automation systems",
      "New installations, expansions, and retrofit projects",
    ],
  },
  {
    title: "Security Camera & CCTV Infrastructure",
    description:
      "Commercial and residential surveillance infrastructure, including network-based IP camera systems and traditional CCTV applications.",
    items: [
      "IP camera installation and mounting",
      "PoE camera infrastructure",
      "CCTV and surveillance cabling",
      "Cat5e, Cat6, and Cat6A camera connections",
      "Network video recorder (NVR) installation",
      "Digital video recorder (DVR) infrastructure",
      "Camera positioning and coverage planning",
      "Remote viewing and network connectivity configuration",
      "Camera system expansion and upgrades",
      "Surveillance network segmentation",
      "Equipment organization and system troubleshooting",
    ],
  },
  {
    title: "Access Control & Security Infrastructure",
    description:
      "Low-voltage infrastructure and connectivity for electronic access and building security applications.",
    items: [
      "Access control cabling",
      "Door access system infrastructure",
      "Card reader and keypad wiring",
      "Low-voltage device connections",
      "Intercom and entry communication wiring",
      "Network connectivity for security equipment",
      "Equipment and controller interconnections",
      "Infrastructure expansion and upgrades",
    ],
  },
  {
    title: "Commercial Audio/Video & Communications",
    description:
      "Installation and connectivity infrastructure for commercial audio/video and communications environments.",
    items: [
      "Commercial display and monitor installations",
      "Digital signage infrastructure",
      "Conference room connectivity",
      "Audio/video cabling and equipment connections",
      "Network-connected AV equipment",
      "HDMI and signal distribution infrastructure",
      "Commercial communications wiring",
      "Equipment mounting and cable management",
      "Meeting room and presentation system connectivity",
    ],
  },
  {
    title: "Cable Management, Pathways & Infrastructure",
    description:
      "Professional cable routing and pathway installation for organized, accessible, and maintainable infrastructure.",
    items: [
      "Cable routing through walls and ceilings",
      "Cable tray and pathway installation",
      "Conduit and raceway installations",
      "Overhead and elevated cable installations",
      "Vertical and horizontal cable distribution",
      "Server room and telecommunications room organization",
      "Equipment rack and cabinet installation",
      "Cable support and management systems",
      "Infrastructure preparation for construction and renovations",
      "Professional labeling and cable identification",
    ],
  },
  {
    title: "Network Design, Configuration & Technical Support",
    description:
      "Technical networking knowledge to configure, integrate, and troubleshoot modern network environments beyond physical installation.",
    items: [
      "IP addressing and subnet design",
      "VLAN planning and implementation",
      "Layer 2 and Layer 3 networking",
      "Routing and switching configuration",
      "Cisco networking environments",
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

const problems = [
  "Slow, unreliable, or poorly distributed network connectivity",
  "Insufficient network drops and data connections",
  "Disorganized or improperly routed cabling",
  "Poor Wi-Fi coverage and connectivity dead zones",
  "Network congestion and infrastructure limitations",
  "Incorrect IP addressing and subnet configuration",
  "Damaged or outdated cabling systems",
  "Inadequate communications room organization",
  "CCTV connectivity and camera communication issues",
  "Insufficient infrastructure for new equipment",
  "Building automation wiring and connectivity issues",
  "Infrastructure requiring expansion or modernization",
];

const environments = [
  "Commercial offices and business facilities",
  "Retail stores and commercial units",
  "Industrial and warehouse environments",
  "New construction and renovation projects",
  "Electrical and communications contractors",
  "General contractors and construction projects",
  "Server rooms and telecommunications rooms",
  "Multi-unit residential buildings",
  "Residential network and communications infrastructure",
  "Security and surveillance installations",
  "Building automation and control infrastructure",
];

const process = [
  {
    title: "Site Assessment",
    description:
      "Evaluate the property, existing infrastructure, installation requirements, cable pathways, and access conditions.",
  },
  {
    title: "Planning & Design",
    description:
      "Determine network architecture, cable routes, equipment locations, addressing requirements, and installation methods.",
  },
  {
    title: "Infrastructure Installation",
    description:
      "Perform cable pulling, routing, pathway installation, mounting, and infrastructure preparation using appropriate professional equipment.",
  },
  {
    title: "Termination & Configuration",
    description:
      "Complete cable termination, patch panel installation, equipment mounting, labeling, network configuration, and system integration.",
  },
  {
    title: "Testing & Verification",
    description:
      "Verify connections, inspect installation quality, test system functionality, and troubleshoot identified issues.",
  },
  {
    title: "Final Organization & Documentation",
    description:
      "Complete cable management, equipment organization, and relevant network documentation to support future maintenance and expansion.",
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

export default function BusinessNetworking() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      <Navbar />

      <div className="top-banner">
        ⚡ Commercial Infrastructure &nbsp; • &nbsp;
        🏢 Network Engineering &nbsp; • &nbsp;
        📍 Durham Region, Ontario
      </div>

      <section
        className={`hero-pro-2 hero-center-2 ${loaded ? "show-2" : ""}`}
      >
        <div className="hero-center-content-2">
          <h1>
            🏢 Commercial Network, Communications
            <span className="accent">
              {" "} & Infrastructure Services
            </span>
          </h1>

          <p>
            Professional network engineering, structured cabling,
            telecommunications, fibre infrastructure, low-voltage
            installations, and integrated building technologies.
          </p>

          <div className="hero-buttons center-only">
            <Link to="/" className="btn primary">
              Return Home
            </Link>
          </div>

          <div className="hero-details">
            <div className="infrastructure-intro">
              <h2>
               
              </h2>

              <p>
                Durham Tech Group, in partnership with JSolutions
                , provides comprehensive IT infrastructure,
                structured cabling, telecommunications, low-voltage
                installation, and network engineering services for
                commercial, industrial, and residential environments.
              </p>

              <p>
                Modern businesses and commercial facilities depend on
                reliable network infrastructure, communications systems,
                and integrated building technologies. Proper installation,
                configuration, and organization are essential to ensuring
                these systems operate efficiently and remain scalable
                for the future.
              </p>

              <p>
                From structured cabling and fibre infrastructure to
                complex network configurations, CCTV systems, Building
                Automation Systems (BAS), and commercial communications
                installations, we provide practical infrastructure
                solutions.
              </p>

              <p>
                We can accommodate a wide range of installation
                environments and project requirements.
              </p>
            </div>

            <div className="infrastructure-heading">
              <h2>Our Services & Technical Capabilities</h2>
              <p>
                Comprehensive infrastructure services covering the
                physical installation, connectivity, configuration,
                and organization of modern building and business systems.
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
              title="Commercial, Industrial & Residential Applications"
              description="Our services accommodate a wide variety of environments and project requirements."
              items={environments}
            />

            <ServiceSection
              title="Common Infrastructure Problems We Solve"
              description="We help identify and address common network, cabling, communications, and infrastructure challenges."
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
                Have an IT, Communications or Infrastructure Project?
              </h2>

              <p>
                Whether you're a business owner, property manager,
                general contractor, electrical contractor, or commercial
                property developer, Durham Tech Group can assist
                with your next infrastructure project.
              </p>

              <p>
                From network engineering and structured cabling to
                CCTV installations, BAS wiring, fibre infrastructure,
                and complete low-voltage communications installations,
                we offer a broad range of technical capabilities.
              </p>

              <p>
                Contact us to discuss your project, review your
                requirements, and arrange a site assessment.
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
                Professional IT, Network, Communications &
                Infrastructure Solutions.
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
              🏢 Commercial Infrastructure • Network Engineering •
              Structured Cabling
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
