import React from "react";
import alAliahImg from "../assets/al-aliah-demo.webp";
import lawFirmImg from "../assets/law-firm-crm.webp";

const cases = {
  alAliah: {
    href: "/al-aliah-case-study/",
    title: "Al Aliah Property Management System",
    desc: "An offline desktop app that replaced one Excel sheet for a 30+ unit building in Abu Dhabi. The client reports 70–80% less manual work.",
    img: alAliahImg,
    alt: "Al Aliah property management dashboard with demo data",
  },
  lawFirm: {
    href: "/law-firm-case-study/",
    title: "Law Firm CRM & Internal Tool",
    desc: "A private web app for a US law firm, with logins, roles and a document vault. The whole team has it on their phones.",
    img: lawFirmImg,
    alt: "Illustration of a law firm CRM on a computer and a phone",
  },
};

const CaseCard = ({ name }) => {
  const { href, title, desc, img, alt } = cases[name];

  return (
    <a
      href={href}
      className="lift group grid items-center gap-5 md:grid-cols-2 md:gap-10 rounded-[2rem] bg-white border border-black/5 p-4 md:p-6 shadow-sm"
    >
      <span className="block aspect-[4/3] overflow-hidden rounded-2xl bg-black/5">
        <img
          src={img}
          alt={alt}
          width="1000"
          height="750"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
        />
      </span>
      <span className="block px-2 pb-3 md:p-4">
        <span className="mb-2 block text-[10px] md:text-xs font-bold text-secondary uppercase tracking-[0.2em]">
          Client work
        </span>
        <span className="block text-2xl md:text-3xl font-black text-primary tracking-tight">
          {title}
        </span>
        <span className="mt-3 block text-sm md:text-base text-secondary font-medium leading-relaxed">
          {desc}
        </span>
        <span className="arrow-link mt-5 group-hover:border-secondary group-hover:text-secondary">
          Read the case study ⟶
        </span>
      </span>
    </a>
  );
};

export default CaseCard;
