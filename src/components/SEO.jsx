import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_NAME = "Durham Tech Group";
const PHONE = "+1-289-803-2141";
const BASE_PATH = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;
const SITE_ROOT = `${window.location.origin}${BASE_PATH}`;

const pageSEO = {
  "/": {
    title: "Computer & Electronics Repair in Durham Region | Durham Tech Group",
    description:
      "Computer, laptop, phone, tablet and electronics repair in Durham Region, Ontario. Pickup and return can be arranged, with scheduled drop-offs and residential and business IT support.",
    type: "website",
  },
  "/computer-repair": {
    title: "Computer & Laptop Repair in Durham Region | Durham Tech Group",
    description:
      "Get help with desktop and laptop repairs, hardware issues, operating system errors and computer troubleshooting in Durham Region, Ontario.",
    type: "service",
  },
  "/virus-removal": {
    title: "Virus & Malware Removal in Durham Region | Durham Tech Group",
    description:
      "Professional virus and malware removal, security cleanup, unwanted software removal and computer protection support in Durham Region, Ontario.",
    type: "service",
  },
  "/upgrades": {
    title: "Computer Hardware Upgrades in Durham Region | Durham Tech Group",
    description:
      "Improve your computer with compatible SSD, RAM, graphics card and hardware upgrades. Serving Durham Region, Ontario.",
    type: "service",
  },
  "/networking": {
    title: "Home Networking & Structured Cabling | Durham Tech Group",
    description:
      "Residential networking, Wi-Fi setup, network equipment and structured cabling support in Durham Region and surrounding Ontario communities.",
    type: "service",
  },
  "/data-recovery": {
    title: "Data Recovery Services in Durham Region | Durham Tech Group",
    description:
      "Get help recovering lost, deleted or inaccessible files from supported storage devices. Data recovery assessment in Durham Region, Ontario.",
    type: "service",
  },
  "/business-networking": {
    title: "Business Networking & Structured Cabling | Durham Tech Group",
    description:
      "Business network installation, structured cabling, fibre optic infrastructure, routers, switches and communications support in Durham Region, Ontario.",
    type: "service",
  },
  "/business-security": {
    title: "Business Security Camera Systems | Durham Tech Group",
    description:
      "Business security systems, surveillance camera installation and network security support for organizations in Durham Region, Ontario.",
    type: "service",
  },
  "/cloud-backup": {
    title: "Business Cloud Backup & Data Protection | Durham Tech Group",
    description:
      "Cloud storage setup, automated backups, data protection and disaster recovery planning for homes and businesses in Durham Region, Ontario.",
    type: "service",
  },
  "/managed-it": {
    title: "Managed IT Services in Durham Region | Durham Tech Group",
    description:
      "Managed IT support for businesses, including system maintenance, monitoring, troubleshooting and ongoing technology assistance in Durham Region.",
    type: "service",
  },
  "/diagnostics": {
    title: "Computer Diagnostics in Durham Region | Durham Tech Group",
    description:
      "Identify computer hardware, software and performance problems with professional diagnostic support in Durham Region, Ontario.",
    type: "service",
  },
  "/pcb-repair": {
    title: "PCB & Circuit Board Repair | Durham Tech Group",
    description:
      "Electronic circuit board and PCB troubleshooting and repair assessment from Durham Tech Group, serving Durham Region, Ontario.",
    type: "service",
  },
  "/remote-support": {
    title: "Remote IT & Computer Support | Durham Tech Group",
    description:
      "Convenient remote computer and IT support for software issues, setup, troubleshooting and technical assistance across Ontario.",
    type: "service",
  },
  "/console-repair": {
    title: "Gaming Console Repair in Durham Region | Durham Tech Group",
    description:
      "Gaming console troubleshooting, diagnostics and repair support in Durham Region, Ontario. Get help with console hardware and software issues.",
    type: "service",
  },
  "/phone-repair": {
    title: "Mobile Phone Repair in Durham Region | Durham Tech Group",
    description:
      "Mobile phone diagnostics, troubleshooting and repair support in Durham Region, Ontario. Contact Durham Tech Group about your device.",
    type: "service",
  },
  "/tablet-repair": {
    title: "Tablet Repair in Durham Region | Durham Tech Group",
    description:
      "Tablet diagnostics, troubleshooting and repair support in Durham Region, Ontario. Get help with tablet hardware and software issues.",
    type: "service",
  },
  "/hours": {
    title: "Service Hours & Availability | Durham Tech Group",
    description:
      "View Durham Tech Group service hours and learn about in-person and remote technical support across Durham Region and Ontario.",
    type: "website",
  },
  "/book-appointment": {
    title: "Book a Repair or IT Service | Durham Tech Group",
    description:
      "Request a computer repair, device diagnostic or IT service appointment with Durham Tech Group.",
    noindex: true,
  },
  "/write-review": {
    title: "Write a Review | Durham Tech Group",
    description: "Share feedback about your experience with Durham Tech Group.",
    noindex: true,
  },
  "/privacypolicy": {
    title: "Privacy Policy | Durham Tech Group",
    description: "Read the Durham Tech Group privacy policy.",
    noindex: true,
  },
  "/terms": {
    title: "Terms & Conditions | Durham Tech Group",
    description: "Read the Durham Tech Group terms and conditions.",
    noindex: true,
  },
  "/user-agreement": {
    title: "User Agreement | Durham Tech Group",
    description: "Read the Durham Tech Group user agreement.",
    noindex: true,
  },
};

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function setCanonical(url) {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }
  element.setAttribute("href", url);
}

export default function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const page = pageSEO[normalizedPath] ?? {
      title: `Page Not Found | ${SITE_NAME}`,
      description: "The page you are looking for could not be found.",
      noindex: true,
    };
    const canonicalUrl = `${SITE_ROOT}${normalizedPath.replace(/^\//, "")}`;
    const robots = page.noindex ? "noindex,follow" : "index,follow";

    document.title = page.title;
    setMeta("name", "description", page.description);
    setMeta("name", "robots", robots);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("property", "og:title", page.title);
    setMeta("property", "og:description", page.description);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", page.title);
    setMeta("name", "twitter:description", page.description);
    setCanonical(canonicalUrl);

    let structuredData = document.getElementById("dtg-local-business-schema");
    if (!structuredData) {
      structuredData = document.createElement("script");
      structuredData.id = "dtg-local-business-schema";
      structuredData.type = "application/ld+json";
      document.head.appendChild(structuredData);
    }

    structuredData.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: SITE_NAME,
      url: SITE_ROOT,
      telephone: PHONE,
      description:
        "Computer and electronics repair, IT support, business networking and technical services serving Durham Region, Ontario. Pickup and return can be arranged, with device drop-offs by appointment.",
      areaServed: [
        { "@type": "AdministrativeArea", name: "Durham Region, Ontario" },
        { "@type": "City", name: "Oshawa, Ontario" },
        { "@type": "City", name: "Whitby, Ontario" },
        { "@type": "City", name: "Ajax, Ontario" },
        { "@type": "City", name: "Pickering, Ontario" },
        { "@type": "City", name: "Bowmanville, Ontario" },
        { "@type": "AdministrativeArea", name: "Clarington, Ontario" },
        { "@type": "AdministrativeArea", name: "Uxbridge, Ontario" },
        { "@type": "AdministrativeArea", name: "Scugog, Ontario" },
        { "@type": "AdministrativeArea", name: "Brock Township, Ontario" },
      ],
      serviceType: [
        "Computer repair",
        "Mobile phone and tablet repair",
        "Electronics repair",
        "Managed IT services",
        "Business networking",
        "Structured cabling",
        "Fibre optic infrastructure",
        "Security systems",
        "Cloud backup",
      ],
    });
  }, [pathname]);

  return null;
}
