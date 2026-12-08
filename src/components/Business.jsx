import rack from "../assets/stockhd.png";
import r1 from "../assets/rack2.png";
import r2 from "../assets/stuff1.jpg";
import r3 from "../assets/stuff5.jpg";
import r4 from "../assets/networkswitch1.jpg";
import { ArrowDown } from "lucide-react";

export default function Business() {
  return (
    <section id="business">
      <div className="container">

        {/* 🔥 MATCHES RESIDENTIAL TITLE */}

        <div className="grid">

          <div className="card">
            <img src={rack} />
            <h3>Managed IT</h3>
            <p>
              Complete IT management, monitoring, and support for your business operations.
            </p>
          </div>

          <div className="card">
            <img src={r4} />
            <h3>Networking</h3>
            <p>
              Routers, switches, structured cabling, and reliable network infrastructure setup.
            </p>
          </div>

          <div className="card">
            <img src={r2} />
            <h3>Security Systems</h3>
            <p>
              Surveillance, endpoint protection, and network security solutions.
            </p>
          </div>

          <div className="card">
            <img src={r3} />
            <h3>Cloud & Backup</h3>
            <p>
              Secure cloud storage, backups, and disaster recovery planning.
            </p>
          </div>

        </div>

        {/* 🔥 SAME CTA AS RESIDENTIAL */}
        <div className="res-cta">

         
          <div className="cta-buttons">
            <a href="tel:289 803 2141" className="cta-btn">
              📞 Call Now
            </a>

            <a href="#contact" className="cta-btn">
              📅 Book Appointment
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}