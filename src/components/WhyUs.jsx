import { useState, useEffect } from "react";
import rack from "../assets/12.jpg";
import r2 from "../assets/rackroom.jpg";
import r3 from "../assets/toolkit.jpg";

const images = [rack, r2, r3];

export default function WhyUs() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);

      setTimeout(() => {
        setIndex((prev) => (prev + 1) % images.length);
        setFade(true);
      }, 300);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="whyus-section">

      {/* 🔥 BACKGROUND IMAGE */}
      <img
        src={images[index]}
        className={`whyus-bg-img ${fade ? "fade-in-img" : "fade-out-img"}`}
        alt=""
      />

      {/* 🔥 OVERLAY */}
      <div className="whyus-overlay" />

      {/* 🔥 CONTENT */}
      <div className="whyus-content">

        <div className="section-banner">
          <h2>
            Why Choose <br />
            Our Team?
          </h2>
        </div>

        <div className="container">
          <div className="grid">

            <div className="info-box fade-in" style={{ transitionDelay: "0s" }}>
              <h3>Experienced Team</h3>
              <p>Licensed professionals delivering reliable IT solutions.</p>
              <p>Fast response times and clear communication.</p>
            </div>

            <div className="info-box fade-in" style={{ transitionDelay: "0.15s" }}>
              <h3>Mobile Service</h3>
              <p>We come directly to you across Durham Region.</p>
              <p>No hassle — fast, on-site solutions.</p>
            </div>

            <div className="info-box fade-in" style={{ transitionDelay: "0.3s" }}>
              <h3>24/7 Support</h3>
              <p>Remote and on-site support anytime.</p>
              <p>We’re ready whenever issues come up.</p>
            </div>

          </div>
        </div>

      </div>

    </section>
  );
}