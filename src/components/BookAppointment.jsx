import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

// IMAGES
import r1 from "../assets/stock2.png"; //desktop repair
import r2 from "../assets/laptoprepair.png"; //laptop repair
import r3 from "../assets/hs.png"; //   fire alarm guy
import r4 from "../assets/virus.png";  //virus 
import b1 from "../assets/stockhd.png";  //hard drive
import b2 from "../assets/it.png"; // it systems cloud thingy image

import b3 from "../assets/cables.png"; //cables
import b4 from "../assets/rack2.png";  //server rack, cables

import dev from "../assets/cloud.png"; // cloud backup
import xb from "../assets/xboxrepair.png"; // xbox repair image


import t1 from "../assets/java.png"; // codding pic
import t2 from "../assets/tablet.png"; // tablet repair
import t3 from "../assets/phonerepair.png"; // phone repair
import t7 from "../assets/fanphoto.jpg"; //  motherboard fan  image 
import t9 from "../assets/homenetwork.png"; // hme network image

import t8 from "../assets/pc2.jpg"; //  computer image

import t4 from "../assets/pcb.jpg"; //  pcb1 image 

import t5 from "../assets/remote.png"; //  remote suppport image 
import t6 from "../assets/diag.png"; //  diagnostics image  

export default function BookAppointment() {
  const [loaded, setLoaded] = useState(false);
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [type, setType] = useState("");
  const [service, setService] = useState("");
  const [support, setSupport] = useState([]);

  const [date, setDate] = useState("");
  const [date2, setDate2] = useState("");
  const [date3, setDate3] = useState("");
  const [time, setTime] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => setLoaded(true), []);
  useEffect(() => {
  setSupport([]);
}, [type]);
  const toggleSupport = (item) => {
    if (support.includes(item)) {
      setSupport(support.filter((s) => s !== item));
    } else {
      setSupport([...support, item]);
    }
  };

  // SUCCESS SCREEN
  if (submitted) {
    return (
      <>
        <Navbar />
        <div className="top-banner">
          ⚡ Same-Day Repairs • 🛠 Cheap Diagnostics • 📍 Serving Ontario
        </div>

        <section className="hero-pro-2 hero-center-2 show-2">
          <div className="hero-center-content-2">
            <h1>✅ Request <span className="accent">Submitted</span></h1>

            <p>
              Your booking request has been received. We will contact you shortly
              to confirm your appointment.
            </p>

            <div className="success-box">
              📞 Expect a call, text, or email within 30 minutes during business hours.
            </div>

            <div className="hero-buttons center-only">
              <Link to="/" className="btn primary">Return Home</Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="top-banner">
        ⚡ Same-Day Repairs • 🛠 Cheap Diagnostics • 📍 Serving Ontario
      </div>

      <section className={`hero-pro-2 hero-center-2 ${loaded ? "show-2" : ""}`}>
        <div className="hero-center-content-2">

          <h1>📅 Book <span className="accent">Appointment</span></h1>
          <p>Select the best options below to let us know how we can help.</p>

          <div className="hero-buttons center-only">
            <Link to="/" className="btn primary">Return Home</Link>
          </div>

          {/* PROGRESS */}
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${(step / 5) * 100}%` }}
            />
          </div>

          <div className="hero-details">

            {/* STEP 1 */}
            {step === 1 && (
              <>
                <h3>Home or Business</h3>

                <div className="option-grid">
                  <div className={`option-card ${type === "home" ? "active" : ""}`} onClick={() => setType("home")}>
                    🏠 <p>Home</p><div className="radio-circle" />
                  </div>

                  <div className={`option-card ${type === "business" ? "active" : ""}`} onClick={() => setType("business")}>
                    🏢 <p>Business</p><div className="radio-circle" />
                  </div>
                </div>

                <div className="hero-buttons center-only">
                  <button disabled={!type} onClick={() => setStep(2)} className="btn primary">
                    Next
                  </button>
                </div>
              </>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <>
                <h3>Service Type</h3>

                <div className="option-grid">
                  <div className={`option-card ${service === "visit" ? "active" : ""}`} onClick={() => setService("visit")}>
                    🖥️ <p>Technician Visit</p><div className="radio-circle" />
                  </div>

                  <div className={`option-card ${service === "remote" ? "active" : ""}`} onClick={() => setService("remote")}>
                    🎧 <p>Remote Support</p><div className="radio-circle" />
                  </div>

                  <div className={`option-card ${service === "estimate" ? "active" : ""}`} onClick={() => setService("estimate")}>
                    🧾 <p>Estimate Request</p><div className="radio-circle" />
                  </div>
                </div>

                <div className="hero-buttons center-only">
                  <button onClick={() => setStep(1)} className="btn secondary">Back</button>

                  <button disabled={!service} onClick={() => setStep(3)} className="btn primary">
                    Next
                  </button>
                </div>
              </>
            )}

      {/* STEP 3 */}
{step === 3 && (
  <>
    <h3>Select Services Needed</h3>

    {/* TOP BUTTONS */}
    <div className="hero-buttons center-only">
      <button onClick={() => setStep(2)} className="btn secondary">
        Back
      </button>

      <button
        onClick={() => {
          if (support.length === 0) {
            alert("Please select at least one service.");
            return;
          }
          setStep(4);
        }}
        className="btn primary"
      >
        Continue
      </button>
    </div>

    {/* HOME */}
    {type === "home" && (
      <>
        <h4 className="booking-group-title">Residential Services</h4>
        <div className="service-grid">
          {[
            { title: "Desktop Repair", desc: "Fix & troubleshoot desktops", img: r1 },
            { title: "Laptop Repair", desc: "All laptop issues", img: r2 },
            { title: "Virus Removal", desc: "Malware cleanup", img: r4 },
            { title: "Upgrades", desc: "SSD, RAM upgrades", img: t7 },
            { title: "Data Recovery", desc: "Recover lost files", img: b1 }, // best match
            { title: "Networking", desc: "Home network setup", img: t9 },
          ].map((item, i) => (
            <div
              key={i}
              className={`service-card ${support.includes(item.title) ? "active" : ""}`}
              onClick={() => toggleSupport(item.title)}
            >
              <img src={item.img} alt="" />
              <div className="service-card-content">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
              <div className="radio-circle" />
            </div>
          ))}
        </div>

        <h4 className="booking-group-title">Device Repair</h4>
        <div className="service-grid">
          {[
            { title: "Console Repair", desc: "PlayStation, Xbox fixes", img: xb },
            { title: "Phone Repair", desc: "Screen, battery, etc.", img: t3 },
            { title: "Tablet Repair", desc: "iPad & tablet fixes", img: t2 },
          ].map((item, i) => (
            <div
              key={i}
              className={`service-card ${support.includes(item.title) ? "active" : ""}`}
              onClick={() => toggleSupport(item.title)}
            >
              <img src={item.img} alt="" />
              <div className="service-card-content">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
              <div className="radio-circle" />
            </div>
          ))}
        </div>
      </>
    )}

    {/* BUSINESS */}
    {type === "business" && (
      <>
        <h4 className="booking-group-title">Business Services</h4>
        <div className="service-grid">
          {[
            { title: "Managed IT", desc: "Full IT management", img: b2 },
            { title: "Networking", desc: "Infrastructure setup", img: b3 },
            { title: "Security", desc: "Business protection systems", img: r3 },
            { title: "Cloud Backup", desc: "Cloud storage & backups", img: dev },
          ].map((item, i) => (
            <div
              key={i}
              className={`service-card ${support.includes(item.title) ? "active" : ""}`}
              onClick={() => toggleSupport(item.title)}
            >
              <img src={item.img} alt="" />
              <div className="service-card-content">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
              <div className="radio-circle" />
            </div>
          ))}
        </div>
      </>
    )}

    {/* ADDITIONAL */}
    <h4 className="booking-group-title">Additional</h4>
    <div className="service-grid">
      {[
        { title: "Diagnostics", desc: "Full system diagnostics", img: t6 },
        { title: "PCB Repair", desc: "Board-level repair", img: t4 },     
        { title: "Full-Stack Development", desc: "App, Web & backend systems", img: t1 },
      ].map((item, i) => (
        <div
          key={i}
          className={`service-card ${support.includes(item.title) ? "active" : ""}`}
          onClick={() => toggleSupport(item.title)}
        >
          <img src={item.img} alt="" />
          <div className="service-card-content">
            <h4>{item.title}</h4>
            <p>{item.desc}</p>
          </div>
          <div className="radio-circle" />
        </div>
      ))}
    </div>
  </>
)}
            {/* STEP 4 */}
            {step === 4 && (
              <>
                <h3>Select Preferred Dates</h3>

                <div className="form-grid">
                  <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                  <input type="date" value={date2} onChange={(e) => setDate2(e.target.value)} />
                  <input type="date" value={date3} onChange={(e) => setDate3(e.target.value)} />
                  <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
                  <input type="text" placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
                </div>

                <div className="hero-buttons center-only">
                  <button onClick={() => setStep(3)} className="btn secondary">Back</button>

                  <button
                    disabled={!date || !time || !address}
                    onClick={() => setStep(5)}
                    className="btn primary"
                  >
                    Continue
                  </button>
                </div>
              </>
            )}

            {/* STEP 5 */}
            {step === 5 && (
              <>
                <h3>Review Your Request</h3>
                <p>Please check the details below before submitting your booking request.</p>

                <div className="booking-review">
                  <div className="success-box">
                    <h4>Request Details</h4>
                    <p><strong>Customer type:</strong> {type === "home" ? "Home / Residential" : "Business"}</p>
                    <p><strong>Service type:</strong> {service === "visit" ? "Technician Visit" : service === "remote" ? "Remote Support" : "Estimate Request"}</p>
                    <p><strong>Services requested:</strong></p>
                    <ul>
                      {support.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <p><strong>Preferred date 1:</strong> {date || "Not provided"}</p>
                    <p><strong>Preferred date 2:</strong> {date2 || "Not provided"}</p>
                    <p><strong>Preferred date 3:</strong> {date3 || "Not provided"}</p>
                    <p><strong>Preferred time:</strong> {time || "Not provided"}</p>
                    <p><strong>Service address:</strong> {address || "Not provided"}</p>
                  </div>

                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      if (submitting) return;

                      setSubmitting(true);
                      setSubmitError("");

                      const formData = new FormData(e.currentTarget);
                      // Include React state explicitly so every booking choice is sent.
                      formData.set("Customer Type", type === "home" ? "Home / Residential" : "Business");
                      formData.set("Service Type", service === "visit" ? "Technician Visit" : service === "remote" ? "Remote Support" : "Estimate Request");
                      formData.set("Services Requested", support.join(", "));
                      formData.set("Preferred Date 1", date);
                      formData.set("Preferred Date 2", date2 || "Not provided");
                      formData.set("Preferred Date 3", date3 || "Not provided");
                      formData.set("Preferred Time", time);
                      formData.set("Service Address", address);

                      try {
                        const response = await fetch("https://formspree.io/f/xaqzaygj", {
                          method: "POST",
                          body: formData,
                          headers: { Accept: "application/json" },
                        });

                        if (!response.ok) {
                          let message = "We couldn't submit your request. Please check your details and try again.";
                          try {
                            const result = await response.json();
                            if (result?.errors?.length) {
                              message = result.errors.map((item) => item.message).join(" ");
                            }
                          } catch {
                            // Keep the fallback message if the response isn't JSON.
                          }
                          throw new Error(message);
                        }

                        setSubmitted(true);
                      } catch (error) {
                        setSubmitError(error.message || "A network error occurred. Please try again.");
                      } finally {
                        setSubmitting(false);
                      }
                    }}
                    className="booking-form"
                  >
                    {/* Named fields are sent to Formspree and are also visible in the submission. */}
                    <input type="hidden" name="Customer Type" value={type === "home" ? "Home / Residential" : "Business"} />
                    <input type="hidden" name="Service Type" value={service === "visit" ? "Technician Visit" : service === "remote" ? "Remote Support" : "Estimate Request"} />
                    <input type="hidden" name="Services Requested" value={support.join(", ")} />
                    <input type="hidden" name="Preferred Date 1" value={date} />
                    <input type="hidden" name="Preferred Date 2" value={date2 || "Not provided"} />
                    <input type="hidden" name="Preferred Date 3" value={date3 || "Not provided"} />
                    <input type="hidden" name="Preferred Time" value={time} />
                    <input type="hidden" name="Service Address" value={address} />

                    <h4>Your Contact Information</h4>
                    <input type="text" name="Name" placeholder="Your Name" required className="booking-input" />
                    <input type="email" name="Email" placeholder="Your Email" required className="booking-input" />
                    <input type="tel" name="Phone" placeholder="Phone Number" required className="booking-input" />

                    {submitError && <div className="success-box" role="alert">{submitError}</div>}

                    <div className="hero-buttons center-only">
                      <button type="button" onClick={() => setStep(4)} className="btn secondary" disabled={submitting}>
                        Back
                      </button>
                      <button type="submit" className="btn primary" disabled={submitting}>
                        {submitting ? "Submitting..." : "Submit Booking Request"}
                      </button>
                    </div>
                  </form>
                </div>
              </>
            )}

          </div>
        </div>
      </section>
    </>
  );
}