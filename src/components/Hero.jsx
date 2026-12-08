
import { useState } from "react";
import rack from "../assets/mascor.png";

export default function Hero() {
  const [contactOpen, setContactOpen] = useState(false);
  const [showPhone, setShowPhone] = useState(false);

  const technicianPhone = "(289) 803-2141";

  const openContact = () => {
    setShowPhone(false);
    setContactOpen(true);
  };

  const closeContact = () => {
    setContactOpen(false);
    setShowPhone(false);
  };

  return (
    <section className="hero-pro">

      <div className="hero-pro-inner">

        {/* LEFT SIDE */}
        <div className="hero-left fade-in">

          <h1>
            Professional <span className="accent">Mobile, Computer</span>
            <br />
            & Electronics Repair
          </h1>

          <p>
            Professional repair and technical support for mobile phones,
            computers, laptops, tablets, gaming consoles, and electronic
            devices. From diagnostics and hardware repairs to software
            troubleshooting and upgrades, we help keep your technology working.
          </p>

          <div className="hero-buttons">

            <a href="book-appointment" className="btn primary">
              Get a Diagnostic →
            </a>

            <button
              type="button"
              className="btn secondary"
              onClick={openContact}
            >
              📞 Call Now
            </button>

          </div>

          {/* ADDITIONAL IT SERVICES */}
          <p>
            Beyond device repair, we also provide professional IT services,
            including business IT support, managed services, networking,
            structured cabling, fibre optic infrastructure, security systems,
            cloud backup, and custom software development.
          </p>

        </div>

        {/* RIGHT SIDE */}
        <div className="hero-right fade-in">

          <img
            src={rack}
            alt="Computer repair, electronics, and professional IT services"
            fetchPriority="high"
          />

        </div>

      </div>

      {/* CONTACT POPUP */}
      {contactOpen && (
        <>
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
            aria-labelledby="hero-contact-title"
          >
            <button
              type="button"
              className="navbar-contact-close"
              onClick={closeContact}
              aria-label="Close"
            >
              ×
            </button>

            <h2 id="hero-contact-title">
              Contact Our Technicians
            </h2>

            <p>
              Have a question or need help? Get in touch with one of our
              technicians.
            </p>

            <button
              type="button"
              className="navbar-contact-action"
              onClick={() => setShowPhone(!showPhone)}
            >
              {showPhone ? "Hide phone number" : "Call our technicians"}
            </button>

            {showPhone && (
              <p className="navbar-contact-phone">
                {technicianPhone}
              </p>
            )}
          </div>
        </>
      )}

      {/* WAVE DIVIDER */}
      <div className="hero-wave">

        <svg viewBox="0 0 1440 200" preserveAspectRatio="none">
          <path
            fill="#0d1117"
            d="M0,120 C400,200 1000,0 1440,120 L1440,200 L0,200 Z"
          />
        </svg>

      </div>

    </section>
  );
}
