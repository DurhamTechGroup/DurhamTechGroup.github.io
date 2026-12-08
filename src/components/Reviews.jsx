import r2 from "../assets/bger.jpg";

const reviews = [
  {
    name: "Alex M.",
    location: "Oshawa",
    text: "Fixed my gaming PC same day. Super fast and professional service.",
    rating: 5,
  },
  {
    name: "Sarah L.",
    location: "Whitby",
    text: "Removed a virus and optimized my laptop. Runs like brand new.",
    rating: 5,
  },
  {
    name: "Jason K.",
    location: "Ajax",
    text: "Repaired my PS5 HDMI port perfectly. Quick turnaround and fair price.",
    rating: 4,
  },
  {
    name: "Mike T.",
    location: "Pickering",
    text: "Set up our office network professionally. Everything works flawlessly.",
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="reviews-section">

      {/* 🔥 BACKGROUND IMAGE */}
      <img
        src={r2}
        className="reviews-bg-img"
        alt=""
      />

      {/* 🔥 OVERLAY */}
      <div className="reviews-overlay" />

      {/* 🔥 CONTENT */}
      <div className="reviews-content">

        <div className="container">

          <h2>Customer Reviews</h2>
          <p>Feedback from customers across Durham Region</p>

          <div className="reviews-grid">
            {reviews.map((r, i) => (
              <div className="review-card" key={i}>
                <div className="review-top">
                  <div className="avatar">{r.name[0]}</div>
                  <div>
                    <strong>{r.name}</strong>
                    <div className="review-location">{r.location}</div>
                  </div>
                </div>

                <div className="stars">{"★".repeat(r.rating)}</div>

                <p>{r.text}</p>

                <div className="google-badge">Review</div>
              </div>
            ))}
          </div>

        </div>

      </div>

    </section>
  );
}