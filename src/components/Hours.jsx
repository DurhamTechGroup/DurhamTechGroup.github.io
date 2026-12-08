import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Hours() {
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
            Hours of <span className="accent">Operation</span>
          </h1>

          <p>
            We’re available throughout the week to provide fast and reliable service.
          </p>

          {/* BUTTON */}
          <div className="hero-buttons center-only">
            <Link to="/" className="btn primary">
              Return Home
            </Link>
          </div>

          {/* DETAILS */}
          <div className="hero-details">

            <h3>Weekly Hours</h3>
            <ul>
              <li><strong>Monday – Saturday:</strong> 9:00 AM – 8:00 PM</li>
              <li><strong>Sunday:</strong> 10:00 AM – 6:00 PM</li>
            </ul>

            <h3>Same-Day Service</h3>
            <p>
              Most repairs can be completed the same day depending on the issue.
              Contact us early to secure a time slot.
            </p>

            <h3>After Hours</h3>
            <p>
              Emergency or urgent requests may be accommodated outside regular hours
              depending on availability.
            </p>

            <h3>Service Area</h3>
            <p>
              We serve customers across Ontario with both in-person and remote support options.
            </p>

          </div>

        </div>
      </section>

      {/* FOOTER */}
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