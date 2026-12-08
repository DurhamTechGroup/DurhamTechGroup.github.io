import Navbar from "./Navbar";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const FORM_ENDPOINT = "https://formspree.io/f/mgayvanp";

export default function WriteReview() {
  const [loaded, setLoaded] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoaded(true);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) return setError("Please enter your name.");
    if (!email.trim()) return setError("Please enter your email address.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return setError("Please enter a valid email address.");
    }
    if (!text.trim()) return setError("Please write your review.");

    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("email", email.trim());
      formData.append("location", location.trim() || "Not provided");
      formData.append("rating", `${rating} out of 5 stars`);
      formData.append("review", text.trim());
      formData.append("_subject", "New Customer Review - Durham Tech Group");

      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        let message = "Your review could not be submitted. Please try again.";
        try {
          const result = await response.json();
          if (result?.errors?.length) {
            message = result.errors.map((item) => item.message).join(" ");
          }
        } catch {
          // Use the default error if Formspree doesn't return JSON.
        }
        throw new Error(message);
      }

      setSubmitted(true);
      setName("");
      setEmail("");
      setLocation("");
      setRating(5);
      setText("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />

      {/* TOP BANNER */}
      <div className="top-banner">
        ⚡ Same-Day Repairs • 🛠 Cheap Diagnostics • 📍 Serving Ontario
      </div>

      {/* HERO */}
      <section className={`hero-pro-2 hero-center-2 ${loaded ? "show-2" : ""}`}>
        <div className="hero-center-content-2">
          <h1>
            ⭐ Leave a <span className="accent">Review</span>
          </h1>
          <p>Share your experience — your feedback helps others trust our service.</p>

          {submitted ? (
            <div className="review-form" role="status" aria-live="polite">
              <h2>Thank you for your review!</h2>
              <p>Your review was submitted successfully. We appreciate you taking the time to share your experience.</p>
              <p>Reviews are checked before being added to our public customer reviews.</p>
              <div className="review-buttons">
                <button
                  type="button"
                  className="btn primary"
                  onClick={() => {
                    setSubmitted(false);
                    setError("");
                  }}
                >
                  Write Another Review
                </button>
                <Link to="/" className="btn secondary">Return Home</Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="review-form">
              <input
                type="text"
                name="name"
                placeholder="Your Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                maxLength={100}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                maxLength={254}
                required
              />

              <input
                type="text"
                name="location"
                placeholder="Location (optional)"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                autoComplete="address-level2"
                maxLength={100}
              />

              {/* STAR RATING */}
              <div className="star-row" role="group" aria-label="Star rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={star <= rating ? "star active" : "star"}
                    onClick={() => setRating(star)}
                    aria-label={`${star} ${star === 1 ? "star" : "stars"}`}
                    aria-pressed={rating === star}
                  >
                    ★
                  </button>
                ))}
              </div>

              <textarea
                name="review"
                placeholder="Write your review here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                maxLength={2000}
                required
              />

              {error && <p className="review-error" role="alert">{error}</p>}

              <div className="review-buttons">
                <button type="submit" className="btn primary" disabled={submitting}>
                  {submitting ? "Submitting..." : "Submit Review"}
                </button>
                <Link to="/" className="btn secondary">Return Home</Link>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <div className="bottom-bar">
        <div className="bottom-bar-inner">
          <div className="top-banner">
            <div>⚡ Same-Day Repairs • 🛠 Cheap Diagnostics • 📍 Serving Ontario</div>
            <div className="banner-hours">🕒 Mon–Sat: 9AM–8PM • Sun: 10AM–6PM</div>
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
