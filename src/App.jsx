import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Residential from "./components/Residential";
import WhyUs from "./components/WhyUs";
import ServiceAreas from "./components/ServiceAreas";
import Reviews from "./components/Reviews";
import FloatingFAQ from "./components/FloatingFAQ";
import { Link } from "react-router-dom";

export default function App() {

  // 🔥 SCROLL ANIMATION SYSTEM
  useEffect(() => {
 const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      } else {
        entry.target.classList.remove("visible");
      }
    });
  },
  { threshold: 0.05 } // 🔥 LOWERED FROM 0.2
);
    const elements = document.querySelectorAll(".fade-in, .review-fade");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />

      {/* 🔥 TOP BANNER */}
      <div className="top-banner">
        ⚡ Same-Day Repairs &nbsp; • &nbsp; 🛠 Cheap Diagnostics &nbsp; • &nbsp; 📍 Serving Ontario
      </div>

      <Hero />

      {/* 🔥 MAIN SECTIONS */}
      <div className="fade-in"><Residential /></div>
      <div className="fade-in"><WhyUs /></div>
      <div className="fade-in"><ServiceAreas /></div>

      <Reviews />

      <FloatingFAQ />

      {/* 🔥 FOOTER */}
      <div className="bottom-bar">
        <div className="bottom-bar-inner">

          <div className="top-banner">
            <div>
        ⚡ Same-Day Repairs &nbsp; • &nbsp; 🛠 Cheap Diagnostics &nbsp; • &nbsp; 📍 Serving Ontario
            </div>
            <div className="banner-hours">
              🕒 Mon–Sat: 9AM–8PM • Sun: 10AM–6PM
            </div>
          </div>

          <div className="bottom-bar-right">
            <Link to="/privacypolicy">Privacy Policy</Link>
            <Link to="/terms">Terms and Conditions</Link>

            {/* 🔥 FIXED (works across pages) */}
            <a href="/#service-areas">Service Area</a>

            {/* 🔥 NEW */}
            <Link to="/user-agreement">User Agreement</Link>
          </div>

        </div>
      </div>
    </>
  );
}