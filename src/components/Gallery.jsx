import { useState, useEffect } from "react";
import rack from "../assets/12.jpg";
import r2 from "../assets/rackroom.jpg";
import r3 from "../assets/toolkit.jpg";


const images = [rack, r2, r3];

export default function Gallery() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const next = () => setIndex((index + 1) % images.length);
  const prev = () => setIndex((index - 1 + images.length) % images.length);

  return (
    <section className="gallery-section">
      <div className="gallery-slider">

        {/* 🔥 IMAGE (NO KEY RESET = SMOOTH) */}
        <div
          className="gallery-image"
          style={{ backgroundImage: `url(${images[index]})` }}
        />

        <div className="gallery-overlay" />

        <button className="arrow left" onClick={prev}>‹</button>
        <button className="arrow right" onClick={next}>›</button>

      </div>
    </section>
  );
}