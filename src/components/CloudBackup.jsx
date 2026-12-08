
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const services = [
  {
    title: "Automated Cloud Backups",
    description: "Keep important business files protected with scheduled, automated backups.",
    items: [
      "Daily, weekly, or custom backup schedules",
      "Automatic file backups",
      "Full system and file-level backups",
      "Off-site cloud storage configuration",
      "Backup scheduling and configuration"
    ]
  },
  {
    title: "Cloud Storage Configuration",
    description: "Set up cloud storage solutions to keep business data accessible and protected.",
    items: [
      "Cloud storage account setup",
      "Business file storage configuration",
      "Secure data transfers",
      "Folder and file organization",
      "Cloud storage access configuration"
    ]
  },
  {
    title: "Hybrid Backup Solutions",
    description: "Combine local storage with cloud backups for an additional layer of data protection.",
    items: [
      "Local and cloud backup configurations",
      "External drive backup setup",
      "Incremental and full backups",
      "Multiple backup destinations",
      "Backup retention configuration"
    ]
  },
  {
    title: "Data Security and Protection",
    description: "Improve backup security and reduce the risk of unauthorized access or data loss.",
    items: [
      "Encrypted backup configuration where supported",
      "Secure account and access settings",
      "Multi-factor authentication setup",
      "Backup permissions and access controls",
      "Recommendations for ransomware protection"
    ]
  },
  {
    title: "Backup Monitoring and Maintenance",
    description: "Help ensure backups continue running and important files remain protected.",
    items: [
      "Scheduled backup monitoring",
      "Backup status checks",
      "Storage capacity reviews",
      "Backup error troubleshooting",
      "Retention and schedule adjustments"
    ]
  },
  {
    title: "Recovery and Restore Assistance",
    description: "Restore backed-up files when data is accidentally deleted, corrupted, or lost.",
    items: [
      "Individual file recovery",
      "Folder and directory restoration",
      "Previous file version recovery where available",
      "System restore assistance",
      "Data transfer to replacement devices"
    ]
  }
];

const environments = [
  "Small and medium-sized businesses",
  "Home offices",
  "Windows desktop computers",
  "Windows laptops",
  "Mac computers",
  "Business workstations",
  "Office file storage",
  "External hard drives and local backup devices",
  "Cloud-based storage environments"
];

const problems = [
  "Hard drive and SSD failure",
  "Accidental file deletion",
  "Ransomware and malware incidents",
  "Operating system crashes",
  "Corrupted or inaccessible files",
  "Lost or damaged computers",
  "Insufficient backup storage",
  "Backups that fail or stop running",
  "No off-site backup available",
  "Difficulty restoring previous file versions"
];

const process = [
  {
    title: "Assessment",
    description: "Review your devices, business data, storage requirements, and backup priorities."
  },
  {
    title: "Backup Planning",
    description: "Recommend a backup approach based on your data, budget, and recovery requirements."
  },
  {
    title: "System Setup",
    description: "Configure cloud storage, backup schedules, and security settings."
  },
  {
    title: "Testing",
    description: "Verify that backups are completing and test file restoration where possible."
  },
  {
    title: "Monitoring",
    description: "Review backup status and help maintain the configuration as your needs change."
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

export default function CloudBackup() {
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
            ☁️ Cloud <span className="accent">Backup Solutions</span>
          </h1>

          <p>
            Protect your business data with secure cloud backup systems.
            Automatic backups, recovery assistance, and protection against
            data loss, ransomware, and hardware failure.
          </p>

          <div className="hero-buttons center-only">
            <Link to="/" className="btn primary">
              Return Home
            </Link>
          </div>

          {/* WARNING */}
          <div className="virus-warning">
            ⚠️ Data loss can happen instantly. Without proper backups, files may be permanently unrecoverable.
          </div>

          {/* DETAILS */}
          <div className="hero-details">

            <div className="infrastructure-intro">
              <p>
                Your business data is one of your most valuable assets. A reliable
                backup strategy helps protect important files and makes it easier
                to recover from accidental deletion, hardware failure, or cyber threats.
              </p>

              <p>
                We help configure automated cloud backup systems, local and hybrid
                backup options, and secure storage solutions based on your business
                requirements.
              </p>

              <p>
                Backups are only useful if they can be restored. We also help test
                backup functionality and review recovery options so you have a better
                understanding of how your data can be restored.
              </p>
            </div>

            <h2 className="infrastructure-heading">
              Cloud Backup Services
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
              title="Devices and Environments We Support"
              description="Backup configuration for common personal and business computing environments."
              items={environments}
            />

            <ServiceSection
              title="What Cloud Backups Help Protect Against"
              description="A properly configured backup strategy can help reduce the impact of common data loss situations."
              items={problems}
            />

            <section className="infrastructure-section">
              <h2>Our Cloud Backup Setup Process</h2>

              <ol className="installation-process">
                {process.map((step, index) => (
                  <li key={index}>
                    <strong>{step.title}:</strong> {step.description}
                  </li>
                ))}
              </ol>
            </section>

            <section className="infrastructure-cta">
              <h2>Protect Your Business Data</h2>

              <p>
                Don't wait until an important file is lost to think about backups.
                A suitable backup strategy can help protect your business from
                unexpected data loss.
              </p>

              <p>
                We can help assess your storage needs, configure backup schedules,
                and establish recovery options that suit your environment.
              </p>

              <p>
                Contact Durham Tech Group to discuss a cloud backup solution
                for your business.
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
              <h3>Durham Tech Group — Cloud Backup Solutions</h3>

              <p>
                Helping businesses protect important files through cloud storage,
                automated backups, and practical data recovery planning.
              </p>

              <p>
                From individual workstations to small business environments,
                we help configure backup solutions designed around your needs.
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
