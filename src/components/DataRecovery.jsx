
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const services = [
  {
    title: "Hard Drive Data Recovery",
    description: "Recovery assistance for traditional hard drives and external storage devices.",
    items: [
      "HDD data recovery",
      "External hard drive recovery",
      "Accidentally deleted files",
      "Formatted or corrupted drives",
      "Drives that are no longer recognized"
    ]
  },
  {
    title: "SSD Data Recovery",
    description: "Assessment and recovery attempts for solid-state storage devices.",
    items: [
      "Internal SSD recovery",
      "External SSD recovery",
      "Corrupted SSD file systems",
      "Accidental deletion",
      "Storage device detection issues"
    ]
  },
  {
    title: "USB and Memory Card Recovery",
    description: "Help retrieving files from portable storage and removable media.",
    items: [
      "USB flash drive recovery",
      "SD and microSD card recovery",
      "Corrupted removable storage",
      "Accidentally deleted photos and videos",
      "Unreadable memory cards"
    ]
  },
  {
    title: "File and Partition Recovery",
    description: "Recovery attempts for missing, deleted, or inaccessible files and partitions.",
    items: [
      "Accidentally deleted files",
      "Formatted partitions",
      "Corrupted file systems",
      "Missing folders and directories",
      "Operating system crashes"
    ]
  },
  {
    title: "Data Transfer and Backup Assistance",
    description: "Help preserving recovered files and transferring accessible data.",
    items: [
      "Transfer recovered files to replacement storage",
      "Organize recovered documents and media",
      "External storage setup",
      "Backup configuration",
      "Data preservation recommendations"
    ]
  },
  {
    title: "Malware-Related Data Loss",
    description: "Assessment of storage and file accessibility following malware incidents.",
    items: [
      "Files affected by malware",
      "Storage affected by malicious software",
      "Assessment following ransomware incidents",
      "Recovery of accessible files",
      "Recommendations for securing recovered data"
    ]
  }
];

const environments = [
  "Windows desktop computers",
  "Windows laptops",
  "Mac computers and supported storage devices",
  "External hard drives and SSDs",
  "USB flash drives",
  "SD and microSD cards",
  "Personal computers",
  "Small business computers",
  "Workstations and office storage"
];

const problems = [
  "Accidentally deleted files",
  "Formatted or wiped drives",
  "Corrupted file systems",
  "Operating system crashes",
  "Drive not recognized by the computer",
  "Inaccessible folders and partitions",
  "Missing photos and videos",
  "Lost documents and work files",
  "Malware-related file damage",
  "Storage devices showing errors"
];

const process = [
  {
    title: "Initial Assessment",
    description: "Review the storage device and identify the reported data loss issue."
  },
  {
    title: "Device Stabilization",
    description: "Avoid unnecessary writes and further use that could reduce the chances of recovery."
  },
  {
    title: "Recovery Attempt",
    description: "Use appropriate recovery methods to retrieve data that remains accessible."
  },
  {
    title: "File Verification",
    description: "Review recovered files and check their accessibility and integrity where possible."
  },
  {
    title: "Data Transfer",
    description: "Transfer recoverable files to suitable replacement storage."
  }
];

function ServiceSection({ title, description, items }) {
  return (
    <section className="infrastructure-section">
      <h3>{title}</h3>

      {description && <p>{description}</p>}

      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default function DataRecovery() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      <Navbar />

      {/* TOP BANNER */}
      <div className="top-banner">
        ⚡ Same-Day Repairs &nbsp; • &nbsp; 🛠 Cheap Diagnostics &nbsp; • &nbsp; 📍 Serving Ontario
      </div>

      {/* HERO */}
      <section className={`hero-pro-2 hero-center-2 ${loaded ? "show-2" : ""}`}>
        <div className="hero-center-content-2">

          <h1>
            💾 Data <span className="accent">Recovery</span>
          </h1>

          <p>
            Lost files, corrupted drives, or accidental deletion? We recover data from
            hard drives, SSDs, USBs, and more — safely and professionally.
          </p>

          <div className="hero-buttons center-only">
            <Link to="/" className="btn primary">
              Return Home
            </Link>
          </div>

          {/* WARNING */}
          <div className="virus-warning">
            ⚠️ Important: Stop using the device immediately to prevent permanent data loss.
          </div>

          {/* DETAILS */}
          <div className="hero-details">

            <div className="infrastructure-intro">
              <p>
                Data loss can happen suddenly — whether from hardware failure,
                accidental deletion, corruption, or malware. Our recovery process
                is designed to safely retrieve your important files without causing
                further damage.
              </p>

              <p>
                Continuing to use a device after data loss can overwrite files that
                may otherwise be recoverable. If you suspect a drive is failing,
                disconnect it and avoid unnecessary attempts to access it.
              </p>

              <p>
                We assess the storage device, identify possible recovery options,
                and work to retrieve accessible data while minimizing additional
                risk to the original files.
              </p>
            </div>

            <h2 className="infrastructure-heading">
              Data Recovery Services
            </h2>

            {services.map((service, index) => (
              <ServiceSection
                key={index}
                title={service.title}
                description={service.description}
                items={service.items}
              />
            ))}

            <ServiceSection
              title="Devices and Storage We Work With"
              description="Data recovery assistance for a range of common computer storage devices and removable media."
              items={environments}
            />

            <ServiceSection
              title="Common Data Loss Problems"
              description="We help assess a variety of situations where important files have become inaccessible or disappeared."
              items={problems}
            />

            <section className="infrastructure-section">
              <h2>Our Data Recovery Process</h2>

              <ol className="installation-process">
                {process.map((step, index) => (
                  <li key={index}>
                    <strong>{step.title}:</strong> {step.description}
                  </li>
                ))}
              </ol>
            </section>

            <section className="infrastructure-cta">
              <h2>Need Help Recovering Your Files?</h2>

              <p>
                If you've lost important photos, documents, business files, or
                other data, stop using the affected storage device and get it
                assessed before attempting further recovery.
              </p>

              <p>
                Recovery results depend on the device condition, type of failure,
                and whether the lost data has been overwritten. Not every file or
                storage device can be recovered.
              </p>

              <p>
                Contact Durham Tech Group to discuss your data loss situation
                and available recovery options.
              </p>

            
          <div className="hero-buttons center-only">
  <button
    type="button"
    className="nav-btn"
    onClick={() => window.dispatchEvent(new Event("open-contact-popup"))}
  >
    Contact Us
  </button>
</div>
            </section>

            <section className="infrastructure-branding">
              <h3>Durham Tech Group — Data Recovery</h3>

              <p>
                Helping individuals and businesses assess data loss and recover
                accessible files from common computer storage devices.
              </p>

              <p>
                From accidental deletion to corrupted storage, our goal is to
                approach every recovery attempt carefully and protect your
                important information.
              </p>

              <p>
                Serving Durham Region and surrounding Ontario communities.
              </p>
            </section>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <div className="bottom-bar">
        <div className="bottom-bar-inner">

          <div className="top-banner">
            <div>
              ⚡ Same-Day Repairs • 🛠 Cheap Diagnostics • 📍 Serving Ontario
            </div>
            <div className="banner-hours">
              🕒 Mon–Sat: 9AM–8PM • Sun: 10AM–6PM
            </div>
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
