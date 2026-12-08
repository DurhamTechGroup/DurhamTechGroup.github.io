
import { useState } from "react";
import { createPortal } from "react-dom";
import { ShieldCheck, Zap, Headset, Network } from "lucide-react";

import rack from "../assets/stockhd.png";
import cables from "../assets/cables.png";
import it from "../assets/it.png";
import hs from "../assets/hs.png";
import java from "../assets/java.png";
import cloud from "../assets/cloud.png";

import b1 from "../assets/stock2.png";
import rrr from "../assets/virus.png";
import h from "../assets/hardware.jpg";

const faqs = [
  {
    q: "What kind of computer problems can you fix?",
    a: "We help with hardware issues, slow systems, software errors, crashes, blue screens, operating system problems, and general computer troubleshooting.",
  },
  {
    q: "Do you offer on-site or remote service?",
    a: "Yes. We offer remote support and can arrange on-site assistance depending on the type of issue and service location.",
  },
  {
    q: "What types of computers do you repair?",
    a: "We work with desktop computers, laptops, Macs, gaming PCs, and custom-built systems.",
  },
  {
    q: "Do you handle virus and malware removal?",
    a: "Yes. We provide malware troubleshooting, unwanted software removal, security cleanup, and system checks.",
  },
  {
    q: "How long does a typical repair take?",
    a: "Repair times depend on the problem, device, and availability of replacement parts. We can provide an estimated turnaround after an initial assessment.",
  },
  {
    q: "Do you offer data recovery?",
    a: "Yes. We assess supported storage devices and provide data recovery assistance where possible. Recovery is not guaranteed, especially when a drive has physical damage.",
  },
  {
    q: "Can you upgrade my computer instead of replacing it?",
    a: "Absolutely. Depending on your computer, upgrades such as SSDs, RAM, and graphics cards may improve performance and extend its useful life.",
  },
];

const trustFeatures = [
  {
    Icon: ShieldCheck,
    animation: "trust-icon-pulse",
    title: "Trusted Service",
    subtitle: "Reliable Technical Support",
  },
  {
    Icon: Zap,
    animation: "trust-icon-flash",
    title: "Fast Response",
    subtitle: "Efficient Troubleshooting",
  },
  {
    Icon: Headset,
    animation: "trust-icon-support",
    title: "Personal Support",
    subtitle: "Help When You Need It",
  },
  {
    Icon: Network,
    animation: "trust-icon-network",
    title: "Complete Solutions",
    subtitle: "IT & Technology Services",
  },
];

function ServiceCard({ image, alt, title, description, extra, delay }) {
  return (
    <article
      className="service-card fade-in"
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="service-card-image">
        <img src={image} alt={alt} loading="lazy" />
      </div>

      <div className="service-card-content">
        <h3>{title}</h3>
        <p>{description}</p>

        {extra && (
          <p className="service-card-extra">{extra}</p>
        )}
      </div>
    </article>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="service-section-heading service-heading-card">
      <span className="service-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
      <div className="service-heading-line" />
    </div>
  );
}

function TrustBanner() {
  return (
    <div className="services-trust-banner">
      {trustFeatures.map(({ Icon, animation, title, subtitle }) => (
        <div className="services-trust-item" key={title}>
          <span className={`services-trust-icon ${animation}`}>
            <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
          </span>

          <div className="services-trust-text">
            <strong>{title}</strong>
            <span>{subtitle}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function StatisticsSection() {
  const statistics = [
    {
      number: "27+",
      title: "Years in Business",
      description: "Experience and knowledge you can rely on.",
      icon: "✦",
    },
    {
      number: "100%",
      title: "Local Support",
      description: "Personalized support from a local team.",
      icon: "⌖",
    },
    {
      number: "24/7",
      title: "Availability",
      description: "Technology assistance when you need it.",
      icon: "◷",
    },
    {
      number: "Flat Fee",
      title: "Straightforward Pricing",
      description: "Clear pricing without hourly surprises.",
      icon: "$",
    },
  ];

  return (
    <section className="services-statistics-section">
      <div className="services-statistics-header">
        <span className="service-eyebrow">THE DURHAM TECH GROUP DIFFERENCE</span>

        <h2>
          Experience. Reliability. <span>Technology.</span>
        </h2>

        <p>
          We believe technology support should be dependable,
          straightforward, and accessible. From individual devices
          to business infrastructure, we're here to help.
        </p>
      </div>

      <div className="services-statistics-grid">
        {statistics.map((stat, index) => (
          <div className="services-stat-card" key={index}>
            <div className="services-stat-icon">{stat.icon}</div>

            <strong className="services-stat-number">
              {stat.number}
            </strong>

            <h3>{stat.title}</h3>

            <p>{stat.description}</p>
          </div>
        ))}
      </div>

      <div className="services-statistics-footer">
        <span className="services-statistics-footer-dot" />
        <p>Technology solutions for homes and businesses.</p>
      </div>
    </section>
  );
}

export default function Residential() {
  const [openIndex, setOpenIndex] = useState(0);
  const [contactOpen, setContactOpen] = useState(false);

  const technicianPhone = "(289) 803-2141";
  const phoneLink = "tel:+12898032141";

  const toggleFAQ = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  const openContact = () => {
    setContactOpen(true);
  };

  const closeContact = () => {
    setContactOpen(false);
  };

  return (
    <section id="services" className="services-wrapper">

      <div className="container">

        {/* TRUST INDICATORS */}

        <TrustBanner />

        {/* RESIDENTIAL SERVICES */}

        <SectionHeading
          eyebrow="PERSONAL TECHNOLOGY SUPPORT"
          title="Residential Services"
          description="Reliable computer repair, troubleshooting, upgrades, and technical support to keep your devices running smoothly."
        />

        <div className="residential-layout">

          {/* SERVICE CARDS */}

          <div className="residential-grid">

            <ServiceCard
              image={b1}
              alt="Computer repair and troubleshooting"
              title="Computer Repair"
              description="Desktop and laptop repair, Windows, macOS, and Linux troubleshooting, system errors, and performance issues."
              delay={0}
            />

            <ServiceCard
              image={rrr}
              alt="Virus and malware removal"
              title="Virus & Malware Removal"
              description="Malware detection, unwanted software removal, browser cleanup, and security troubleshooting."
              delay={0.1}
            />

            <ServiceCard
              image={h}
              alt="Computer hardware upgrades"
              title="Hardware Upgrades"
              description="SSD, RAM, graphics card, and other compatible hardware upgrades to improve performance and extend the life of your computer."
              delay={0.2}
            />

            <ServiceCard
              image={rack}
              alt="Data recovery and storage equipment"
              title="Data Recovery"
              description="Assistance recovering lost, deleted, or inaccessible files from supported storage devices."
              delay={0.3}
            />

          </div>

          {/* FAQ */}

          <aside className="faq-panel">

            <div className="faq-panel-heading">
              <span className="service-eyebrow">NEED MORE INFORMATION?</span>
              <h3>Frequently Asked Questions</h3>
              <p>
                Find answers to common questions about our services and support.
              </p>
            </div>

            <div className="faq-list">

              {faqs.map((item, i) => (
                <div
                  key={i}
                  className={`faq-item ${openIndex === i ? "active" : ""}`}
                >
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => toggleFAQ(i)}
                    aria-expanded={openIndex === i}
                  >
                    <span>{item.q}</span>
                    <span className="faq-icon">
                      {openIndex === i ? "−" : "+"}
                    </span>
                  </button>

                  <div
                    className={`faq-answer ${openIndex === i ? "show" : ""}`}
                    aria-hidden={openIndex !== i}
                  >
                    <p>{item.a}</p>
                  </div>
                </div>
              ))}

            </div>

            <div className="faq-contact">
              <p>Still have questions?</p>
              <button type="button" onClick={openContact}>
                Contact Our Technicians →
              </button>
            </div>

          </aside>

        </div>

        {/* BUSINESS SERVICES */}

        <div className="business-services-section">

          <SectionHeading
            eyebrow="TECHNOLOGY FOR BUSINESS"
            title="Business Services"
            description="Technology solutions, infrastructure, and professional IT support designed to help businesses stay connected, secure, and productive."
          />

          <div className="business-grid">

            <ServiceCard
              image={it}
              alt="Managed IT services"
              title="Managed IT"
              description="Ongoing IT support, system maintenance, monitoring, troubleshooting, and technology assistance for business operations."
              delay={0}
            />

            <ServiceCard
              image={cables}
              alt="Networking and structured cabling infrastructure"
              title="Networking & Infrastructure"
              description="Network installation and configuration, routers, switches, structured cabling, pathways, fibre optics, coaxial, CAT6, and multiconductor cabling infrastructure."
              delay={0.1}
            />

            <ServiceCard
              image={hs}
              alt="Security and surveillance systems"
              title="Security Systems"
              description="Security camera installations, surveillance equipment, endpoint protection, and network security support."
              delay={0.2}
            />

            <ServiceCard
              image={cloud}
              alt="Cloud storage and backup services"
              title="Cloud & Backup"
              description="Cloud storage configuration, automated backups, data protection, and disaster recovery planning."
              delay={0.3}
            />

            <ServiceCard
              image={java}
              alt="Full-stack software development"
              title="Full-Stack Development"
              description="Custom development of web applications, mobile applications, backend systems, APIs, and database solutions tailored to business needs."
              extra="In partnership with Jsolutions."
              delay={0.4}
            />

          </div>

        </div>

        {/* STATISTICS SECTION */}

        <StatisticsSection />

        {/* BOTTOM CONTACT CTA */}

        <div className="services-bottom-cta">
          <div>
            <span>LET'S GET YOU CONNECTED</span>
            <h2>Need a Hand With Your Technology?</h2>
            <p>
              From everyday computer problems to business infrastructure,
              we're here to help.
            </p>
          </div>

          <button type="button" onClick={openContact}>
            Get In Touch <span>→</span>
          </button>
        </div>

      </div>

      {/* CONTACT POPUP */}

      {contactOpen && createPortal(
        <div className="navbar-contact-root">

          <button
            type="button"
            className="navbar-contact-overlay"
            aria-label="Close contact information"
            onClick={closeContact}
          />

          <div
            className="navbar-contact-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="residential-contact-title"
          >
            <button
              type="button"
              className="navbar-contact-close"
              onClick={closeContact}
              aria-label="Close"
            >
              ×
            </button>

            <div className="contact-popup-icon">✦</div>

            <span className="service-eyebrow">DURHAM TECH GROUP</span>

            <h2 id="residential-contact-title">
              Contact Our Technicians
            </h2>

            <p>
              Have a question or need technical assistance?
              Get in touch with our team.
            </p>

            <a
              href={phoneLink}
              className="navbar-contact-action"
            >
              Call Our Technicians
            </a>

            <a
              href={phoneLink}
              className="navbar-contact-phone"
            >
              {technicianPhone}
            </a>

            <button
              type="button"
              className="contact-popup-dismiss"
              onClick={closeContact}
            >
              Close Window
            </button>

          </div>
        </div>,
        document.body
      )}

    </section>
  );
}
