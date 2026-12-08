export default function Contact() {
  return (
    <section>

      {/* 🔥 BANNER */}
      <div className="section-banner">
        <h2>Contact Our Team</h2>
      </div>

      <div className="container">

        <div className="contact-card">

          <h3>Need Help Fast?</h3>

          <p>
            Call or text to speak directly with one of our technicians.
            We provide fast, reliable service across Durham Region & GTA.
          </p>

          {/* 🔥 BUTTON GROUP */}
          <div className="contact-actions">

            <a href="tel:2898032141" className="contact-btn primary">
              📞 Call Now
            </a>

            <a href="#booking" className="contact-btn secondary">
              📅 Book Appointment
            </a>

          </div>

          <div className="contact-sub">
          
          </div>

        </div>

      </div>

    </section>
  );
}