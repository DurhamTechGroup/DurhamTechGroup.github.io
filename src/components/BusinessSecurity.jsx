import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function BusinessSecurity() {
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
            🔒 Business <span className="accent">Security Systems</span>
          </h1>

          <p>
            Protect your business with professional security installations including
            cameras, access control, and secure network configurations.
          </p>

          {/* 🔥 CTA */}
          <div className="hero-buttons center-only">
            <Link to="/" className="btn primary">
              Return Home
            </Link>
          </div>

          {/* 🔥 DETAILS */}
          <div className="hero-details">

            <p>
              Business security is critical for protecting assets, employees, and sensitive
              information. We install reliable, scalable systems designed to monitor,
              control, and secure your workspace 24/7.
            </p>

            <h3>Security Systems We Install</h3>
            <ul>
              <li>Surveillance camera systems (indoor & outdoor)</li>
              <li>IP camera and remote monitoring setups</li>
              <li>Access control systems (keypads, fobs, card access)</li>
              <li>Door entry and intercom systems</li>
              <li>Motion detection and alert systems</li>
            </ul>

            <h3>Camera & Surveillance Setup</h3>
            <ul>
              <li>High-definition security camera installation</li>
              <li>Full property coverage design</li>
              <li>Remote viewing from phone or computer</li>
              <li>Night vision and motion tracking systems</li>
              <li>Secure recording and storage setup</li>
            </ul>

            <h3>Access Control & Entry Systems</h3>
            <ul>
              <li>Controlled access to restricted areas</li>
              <li>Keycard and keypad entry systems</li>
              <li>Employee access management</li>
              <li>Audit logs and entry tracking</li>
            </ul>

            <h3>Network & System Security</h3>
            <ul>
              <li>Secure router and firewall configuration</li>
              <li>Segmentation of business networks</li>
              <li>Protection against unauthorized access</li>
              <li>Secure remote access setups</li>
            </ul>

            <h3>Common Security Risks We Prevent</h3>
            <ul>
              <li>Unauthorized building access</li>
              <li>Theft and property damage</li>
              <li>Unmonitored areas and blind spots</li>
              <li>Weak or unsecured network systems</li>
              <li>Data exposure and internal risks</li>
            </ul>

            <h3>Our Installation Process</h3>
            <ol>
              <li><strong>Assessment:</strong> Evaluate property and risks</li>
              <li><strong>Planning:</strong> Design security layout</li>
              <li><strong>Installation:</strong> Cameras, wiring, and hardware setup</li>
              <li><strong>Configuration:</strong> Secure system setup</li>
              <li><strong>Testing:</strong> Ensure full coverage and reliability</li>
            </ol>

            <h3>Why Businesses Choose Us</h3>
            <ul>
              <li>Professional and discreet installations</li>
              <li>Reliable, high-quality equipment</li>
              <li>Scalable systems for growing businesses</li>
              <li>Fast and efficient service</li>
              <li>Local trusted support</li>
            </ul>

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