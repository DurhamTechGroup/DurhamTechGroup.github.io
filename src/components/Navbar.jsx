
import { useState, useEffect } from "react";
import logo from "../assets/dt.png";
import logo2 from "../assets/dt.png";
import logo3 from "../assets/1234.png";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [showPhone, setShowPhone] = useState(false);

  // FIX RESIZE BUG
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setOpen(false);
        setMobileDropdown(null);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // CLOSE POPUP WITH ESCAPE
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setContactOpen(false);
        setShowPhone(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  // LISTEN FOR CONTACT BUTTONS ON OTHER PAGES
  useEffect(() => {
    const handleOpenContact = () => openContact();

    window.addEventListener("open-contact-popup", handleOpenContact);

    return () => {
      window.removeEventListener("open-contact-popup", handleOpenContact);
    };
  }, []);

  const toggleDropdown = (section) => {
    setMobileDropdown(mobileDropdown === section ? null : section);
  };

  // OPEN CONTACT POPUP
  const openContact = () => {
    setShowPhone(false);
    setOpen(false);
    setContactOpen(true);
  };

  // CLOSE CONTACT POPUP
  const closeContact = () => {
    setContactOpen(false);
    setShowPhone(false);
  };

  // LOGO CLICK: SCROLL TO TOP ON HOMEPAGE
  const handleLogoClick = (e) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="navbar">
      <div className="nav-inner">

        {/* LOGOS */}
        <div className="logo-group">
          <Link to="/" onClick={handleLogoClick} aria-label="Durham Tech Group home">
            <img src={logo2} alt="Durham Tech Group" />
          </Link>
        </div>

        {/* DESKTOP NAV */}
        <div className="nav-links desktop">

          <div className="dropdown">
            <span>Residential ▾</span>
            <div className="dropdown-menu">
              <Link to="/computer-repair">Desktop Repair</Link>
              <Link to="/computer-repair">Laptop Repair</Link>
              <a href="/virus-removal">Virus Removal</a>
              <a href="/upgrades">Upgrades</a>
              <a href="/data-recovery">Data Recovery</a>
              <a href="/networking">Networking</a>
            </div>
          </div>

          <div className="dropdown">
            <span>Business ▾</span>
            <div className="dropdown-menu">
              <a href="/managed-it">Managed IT</a>
              <a href="/business-networking">Networking</a>
              <a href="/business-networking">Security</a>
              <a href="/cloud-backup">Cloud Backup</a>
            </div>
          </div>

          <div className="dropdown">
            <span>Device Repair ▾</span>
            <div className="dropdown-menu">
              <a href="/console-repair">Console Repair</a>
              <a href="/phone-repair">Phone Repair</a>
              <a href="/tablet-repair">Tablet Repair</a>
            </div>
          </div>

          <div className="dropdown">
            <span>Technical ▾</span>
            <div className="dropdown-menu">
              <a href="/diagnostics">Diagnostics</a>
              <a href="/pcb-repair">PCB Repair</a>
              <a href="/remote-support">Remote Support</a>
            </div>
          </div>

          <div className="dropdown">
            <span>Customer Reviews ▾</span>
            <div className="dropdown-menu">
              <a href="/#reviews">Customer Reviews</a>
              <a href="/write-review">Write a Review</a>
            </div>
          </div>

          <div className="dropdown">
            <span>Policies ▾</span>
            <div className="dropdown-menu">
              <a href="/privacypolicy">Privacy Policy</a>
              <a href="/terms">Terms of Service</a>
            </div>
          </div>

          <div className="dropdown">
            <span>Hours ▾</span>
            <div className="dropdown-menu">
              <a href="/hours">Hours of Operation</a>
            </div>
          </div>

          {/* CONTACT BUTTON */}
          <button
            type="button"
            className="nav-btn"
            onClick={openContact}
          >
            Contact Us
          </button>

          <Link to="/book-appointment" className="nav-btn">
            Book a service
          </Link>

        </div>

        {/* HAMBURGER */}
        <div className="menu-toggle" onClick={() => setOpen(!open)}>
          ☰
        </div>

      </div>

      {/* BACKDROP */}
      {open && (
        <div
          className="menu-backdrop"
          onClick={() => setOpen(false)}
        />
      )}

      {/* SLIDE MENU */}
      <div className={`mobile-menu ${open ? "open" : ""}`}>

        {/* RESIDENTIAL */}
        <div
          className={`mobile-item ${mobileDropdown === "res" ? "active" : ""}`}
          onClick={() => toggleDropdown("res")}
        >
          <span className="mobile-label">Residential</span>
          <span className={`mobile-arrow ${mobileDropdown === "res" ? "open" : ""}`}>
            ▾
          </span>
        </div>

        <div className={`mobile-sub ${mobileDropdown === "res" ? "open" : ""}`}>
          <Link to="/computer-repair">Computer Repair</Link>
          <Link to="/computer-repair">Laptop Repair</Link>
          <Link to="/virus-removal">Virus Removal</Link>
        </div>

        {/* BUSINESS */}
        <div
          className={`mobile-item ${mobileDropdown === "bus" ? "active" : ""}`}
          onClick={() => toggleDropdown("bus")}
        >
          <span className="mobile-label">Business</span>
          <span className={`mobile-arrow ${mobileDropdown === "bus" ? "open" : ""}`}>
            ▾
          </span>
        </div>

        <div className={`mobile-sub ${mobileDropdown === "bus" ? "open" : ""}`}>
          <a href="/managed-it">Managed IT</a>
          <a href="/business-networking">Networking</a>
          <a href="/business-security">Security</a>
        </div>

        {/* DEVICE */}
        <div
          className={`mobile-item ${mobileDropdown === "dev" ? "active" : ""}`}
          onClick={() => toggleDropdown("dev")}
        >
          <span className="mobile-label">Device Repair</span>
          <span className={`mobile-arrow ${mobileDropdown === "dev" ? "open" : ""}`}>
            ▾
          </span>
        </div>

        <div className={`mobile-sub ${mobileDropdown === "dev" ? "open" : ""}`}>
          <a href="/console-repair">Console Repair</a>
          <a href="/phone-repair">Phone Repair</a>
          <a href="/tablet-repair">Tablet Repair</a>
        </div>

        {/* TECH */}
        <div
          className={`mobile-item ${mobileDropdown === "tech" ? "active" : ""}`}
          onClick={() => toggleDropdown("tech")}
        >
          <span className="mobile-label">Technical</span>
          <span className={`mobile-arrow ${mobileDropdown === "tech" ? "open" : ""}`}>
            ▾
          </span>
        </div>

        <div className={`mobile-sub ${mobileDropdown === "tech" ? "open" : ""}`}>
          <a href="/diagnostics">Diagnostics</a>
          <a href="/pcb-repair">PCB Repair</a>
          <a href="/remote-support">Remote Support</a>
        </div>

        {/* MOBILE CONTACT */}
        <button
          type="button"
          className="mobile-contact-btn"
          onClick={openContact}
        >
          Contact Us
        </button>

        {/* BOOK */}
        <Link
          to="/book-appointment"
          className="mobile-contact-btn"
          onClick={() => setOpen(false)}
        >
          Book a service
        </Link>

      </div>

      {/* CONTACT POPUP */}
      {contactOpen && (
        <div
          className="navbar-contact-overlay"
          onClick={closeContact}
        >
          <div
            className="navbar-contact-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="navbar-contact-heading"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              type="button"
              className="navbar-contact-close"
              onClick={closeContact}
              aria-label="Close contact window"
            >
              ×
            </button>

            <img
              className="navbar-contact-logo"
              src={logo}
              alt="Durham Tech Group"
            />

            <h2 id="navbar-contact-heading">
              Speak With a Technician
            </h2>

            <p>
              Need assistance with your computer, mobile device,
              electronics, or IT services?
            </p>

            <p>
              Contact our team directly to speak with one of
              our technicians and discuss your service needs.
            </p>

            {/* REVEAL PHONE NUMBER */}
            <button
              type="button"
              className="navbar-contact-action"
              onClick={() => setShowPhone(true)}
            >
              Call Our Technicians
            </button>

            {showPhone && (
              <div className="navbar-contact-phone">
                <span>Contact our technicians:</span>
                <strong>289 803 2141</strong>
              </div>
            )}

            <span className="navbar-contact-note">
              Durham Tech Group | Electronics | Professional Technology Services
            </span>

          </div>
        </div>
      )}

    </div>
  );
}
