import { Link } from "react-router-dom";

const serviceCommunities = [
  "Oshawa",
  "Whitby",
  "Ajax",
  "Pickering",
  "Courtice",
  "Bowmanville",
  "Uxbridge",
  "Port Perry",
  "Brock Township",
];

export default function ServiceAreas() {
  return (
    <section id="service-areas" className="service-areas">
      <div className="container service-areas-inner">
        <span className="service-areas-eyebrow">LOCAL SERVICE • DURHAM REGION, ONTARIO</span>
        <h2>
          Computer Repair &amp; IT Support Across <span>Durham Region</span>
        </h2>
        <p className="service-areas-intro">
          Durham Tech Group provides computer, laptop, mobile device and electronics
          repair, along with residential and business IT services throughout Durham
          Region. Pickup and return can be arranged, and equipment drop-offs are
          available by appointment.
        </p>

        <div className="service-areas-options">
          <article className="service-area-option">
            <span className="service-area-option-icon" aria-hidden="true">↗</span>
            <h3>Pickup &amp; Return</h3>
            <p>Arrange a convenient pickup for eligible devices, with return coordinated after service.</p>
          </article>
          <article className="service-area-option">
            <span className="service-area-option-icon" aria-hidden="true">⌂</span>
            <h3>Appointment Drop-Offs</h3>
            <p>Prefer to bring your device in? Contact us to arrange a scheduled drop-off.</p>
          </article>
          <article className="service-area-option">
            <span className="service-area-option-icon" aria-hidden="true">⌘</span>
            <h3>Residential &amp; Business IT</h3>
            <p>Get help with device repairs, networking, structured cabling and ongoing IT needs.</p>
          </article>
        </div>

        <div className="service-areas-communities">
          <h3>Communities We Serve</h3>
          <p>Service availability may vary depending on the type of work and location.</p>
          <ul className="service-area-list" aria-label="Durham Region communities served">
            {serviceCommunities.map((community) => (
              <li key={community}>{community}</li>
            ))}
          </ul>
        </div>

        <div className="service-areas-links">
          <Link to="/computer-repair">Computer &amp; Laptop Repair</Link>
          <Link to="/networking">Home Networking</Link>
          <Link to="/business-networking">Business Networking</Link>
          <Link to="/managed-it">Managed IT Services</Link>
        </div>

        <div className="service-areas-cta">
          <p>Not sure if your address is within our pickup area?</p>
          <Link to="/book-appointment" className="service-areas-button">
            Ask About Service Availability <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="map-container">
          <iframe
            title="Map of Durham Region, Ontario"
            src="https://www.google.com/maps?q=Durham+Region+Ontario&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
