import React from "react";
import Section from "./Section";
import { SERVICES } from "../links";

const details = {
  "/internal-tools/": {
    text: "One place for your records, documents and reminders, instead of separate files, papers and chats.",
    icon: "M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z",
  },
  "/custom-crm/": {
    text: "A system built around the way you already work, with logins so each person sees only their part.",
    icon: "M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z",
  },
  "/web-apps/": {
    text: "Client portals, admin panels, online stores and first versions for startups.",
    icon: "M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z",
  },
  "/desktop-apps/": {
    text: "Software for Windows, Mac and Linux that keeps your data on your own computer.",
    icon: "M21 2H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h7v2H8v2h8v-2h-2v-2h7c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z",
  },
};

const Services = () => {
  return (
    <Section
      id="services"
      title="What I can build for you."
      intro="For businesses that have outgrown spreadsheets, paperwork and chats."
      tone="grey"
    >
      <ul className="grid sm:grid-cols-2 gap-6 md:gap-8">
        {SERVICES.map(({ href, label, desc }) => (
          <li key={href}>
            <a
              href={href}
              className="lift group flex h-full flex-col items-start bg-white rounded-3xl p-8 md:p-10 border border-black/5 shadow-sm"
            >
              <span className="w-14 h-14 bg-black/5 text-primary rounded-2xl flex items-center justify-center mb-6 transition-colors duration-500 group-hover:bg-primary group-hover:text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-7 h-7"
                >
                  <path d={details[href].icon} />
                </svg>
              </span>
              <h3 className="text-xl md:text-2xl font-black text-primary mb-2">
                {label}
              </h3>
              <p className="text-[10px] md:text-xs font-bold text-secondary mb-4 uppercase tracking-[0.2em]">
                {desc}
              </p>
              <p className="text-sm md:text-base text-secondary font-medium leading-relaxed mb-6">
                {details[href].text}
              </p>
              <span className="arrow-link mt-auto group-hover:border-secondary group-hover:text-secondary">
                See how it works ⟶
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default Services;
