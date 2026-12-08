import { useState, useEffect } from "react";
import rack from "../assets/rack.png";

export default function ImageCard({ title, description }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % 2);
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="card">
      <img src={rack} />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}