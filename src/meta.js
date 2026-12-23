// Titles, descriptions and structured data for each page.
// Only used at build time (entry-server.jsx), so none of it ships to visitors.
import { CASE_STUDIES, SERVICES, UPWORK_URL } from "./links";

export const SITE = "https://mian-m-jahanzaib.github.io";

const NAME = "Mian Muhammad Jahanzaib";
const JOB = "Full-Stack Web & Desktop App Developer";
const personId = `${SITE}/#person`;

const person = {
  "@type": "Person",
  "@id": personId,
  name: NAME,
  jobTitle: JOB,
  url: `${SITE}/`,
};

const breadcrumbs = (name, url) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name, item: url },
  ],
});

const service = (name, description) => (url) => [
  {
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    description,
    url,
    provider: { "@id": personId },
    areaServed: ["United States", "United Kingdom", "Canada"].map((country) => ({
      "@type": "Country",
      name: country,
    })),
  },
  person,
  breadcrumbs(name, url),
];

const caseStudy = (headline, description, published) => (url) => [
  {
    "@type": "Article",
    headline,
    description,
    url,
    mainEntityOfPage: url,
    image: `${SITE}/og-image.png`,
    datePublished: published,
    author: { "@id": personId },
  },
  person,
  breadcrumbs(headline, url),
];

const homeDescription =
  "Freelance full-stack developer building custom CRMs, internal tools, web apps and offline desktop software for businesses. React, Next.js, Node.js and Electron.";

const homeSchema = (url) => [
  {
    "@type": "WebSite",
    "@id": `${url}#website`,
    url,
    name: NAME,
    inLanguage: "en",
    publisher: { "@id": personId },
  },
  {
    ...person,
    alternateName: ["Mian M Jahanzaib", "MMJ Developer"],
    image: `${SITE}/portrait.webp`,
    description: homeDescription,
    email: "mailto:mianmjahanzaib@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    knowsAbout: [
      "Custom CRM development",
      "Internal business tools",
      "Desktop application development",
      "Web application development",
      "Electron",
      "React",
      "Next.js",
      "Node.js",
      "TypeScript",
      "PHP",
      "SQLite",
      "MySQL",
      "PostgreSQL",
    ],
    makesOffer: SERVICES.map(({ href, label }) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        "@id": `${SITE}${href}#service`,
        name: `${label} development`,
        url: `${SITE}${href}`,
      },
    })),
    subjectOf: CASE_STUDIES.map(({ href, label }) => ({
      "@type": "Article",
      headline: label,
      url: `${SITE}${href}`,
    })),
    sameAs: [
      UPWORK_URL,
      "https://www.linkedin.com/in/mian-m-jahanzaib",
      "https://github.com/Mian-M-Jahanzaib",
      "https://contra.com/mian_m_jahanzaib",
      "https://www.instagram.com/mmj.developer",
      "https://www.facebook.com/mmjdev",
      "https://x.com/mmj_developer",
      "https://www.tiktok.com/@mmj.developer",
      "https://www.youtube.com/@mmj.developer",
    ],
  },
];

const page = (title, description, schema, updated, type = "website") => ({
  title,
  description,
  schema,
  updated,
  type,
});

const internalTools =
  "I build internal tools that replace spreadsheets, paper files and scattered chats, as a web app or a desktop app. Small tools take one to two weeks.";
const customCrm =
  "Custom CRMs for businesses that have outgrown spreadsheets or generic software. Track leads, clients, tasks, payments and documents your way.";
const webApps =
  "Web apps for teams that need the same information everywhere: CRMs, admin panels, client portals and first versions for startups.";
const desktopApps =
  "Offline desktop apps for Windows, Mac and Linux, built with Electron. Your data stays on your computer, with no monthly fees.";
const alAliah =
  "How I replaced one Excel sheet and scattered files with an offline desktop app for a 30+ unit building in Abu Dhabi. Built with Electron and SQLite.";
const lawFirm =
  "How a US law firm went from a single HTML file to a private web app with logins, roles and a document vault, installed on the whole team's phones.";

export const pageMeta = {
  "/": page(`${NAME} | ${JOB}`, homeDescription, homeSchema, "2026-12-24"),
  "/internal-tools/": page(
    `Freelance Internal Tools Developer | ${NAME}`,
    internalTools,
    service("Internal tools development", internalTools),
    "2026-12-24",
  ),
  "/custom-crm/": page(
    `Freelance Custom CRM Developer | ${NAME}`,
    customCrm,
    service("Custom CRM development", customCrm),
    "2026-12-24",
  ),
  "/web-apps/": page(
    `Freelance Web App Developer | ${NAME}`,
    webApps,
    service("Web app development", webApps),
    "2026-12-24",
  ),
  "/desktop-apps/": page(
    `Electron Desktop App Developer | ${NAME}`,
    desktopApps,
    service("Desktop app development", desktopApps),
    "2026-12-24",
  ),
  "/al-aliah-case-study/": page(
    "Offline Property Management System: Al Aliah Case Study",
    alAliah,
    caseStudy(
      "From one Excel sheet to a full property management system",
      alAliah,
      "2026-12-24",
    ),
    "2026-12-24",
    "article",
  ),
  "/law-firm-case-study/": page(
    "Law Firm CRM Case Study: From One File to a Secure App",
    lawFirm,
    caseStudy(
      "Turning a one-file tracker into a secure law firm CRM",
      lawFirm,
      "2026-12-24",
    ),
    "2026-12-24",
    "article",
  ),
};

// The portrait is the homepage's largest element, so browsers should fetch it first.
pageMeta["/"].preload = {
  href: "/portrait-1000.webp",
  srcset:
    "/portrait-600.webp 600w, /portrait-1000.webp 1000w, /portrait-1600.webp 1600w",
  sizes: "(min-width: 768px) min(50vw, 90vh), 50vh",
};
