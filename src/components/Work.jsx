import React, { useState } from "react";
import Reveal from "./Reveal";

// Importing images from src/assets enables Vite caching and hashing
import alAliahImg from "../assets/al-aliah-demo.webp";
import habitgridImg from "../assets/habitgrid.avif";
import digisphereImg from "../assets/digisphere.avif";
import landingPagesImg from "../assets/landing-pages.webp";
import lawFirmImg from "../assets/law-firm-crm.webp";
import storeImg from "../assets/ecommerce-store.webp";

const PillLink = ({ link, title, active }) => {
  const isExternal = link.href.startsWith("http");

  return (
    <a
      href={link.href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      aria-label={title ? `${link.label}: ${title}` : undefined}
      tabIndex={active ? undefined : -1}
      className={`shrink-0 inline-flex items-center gap-1 px-3 py-1.5 border border-primary/20 bg-transparent hover:bg-primary hover:text-white hover:border-primary transition-colors rounded-full text-[10px] font-bold uppercase tracking-widest text-primary ${active ? "" : "pointer-events-none"}`}
    >
      {link.label}
      {isExternal && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-[1em] h-[1em] text-[12px]"
        >
          <path d="M9 5v2h6.59L4 18.59 5.41 20 17 8.41V15h2V5H9z" />
        </svg>
      )}
    </a>
  );
};

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);

  const projects = [
    {
      type: "Client work",
      title: "Al Aliah Property Management System",
      desc: "Offline desktop app for a 30+ unit Abu Dhabi property. The client reports 70–80% less manual work.",
      alt: "Al Aliah property management dashboard showing units, tenants, expiring leases and bounced cheques (demo data)",
      tags: ["Electron.js", "React", "TypeScript", "SQLite"],
      img: alAliahImg,
      links: [{ label: "Case study", href: "/al-aliah-case-study/" }],
    },
    {
      type: "Client work",
      title: "Law Firm CRM & Internal Tool",
      desc: "Leads, tasks, payments and documents in one web app for a US law firm. Installs on phones too.",
      alt: "Illustration of a law firm CRM on a computer and a phone",
      tags: ["Web App", "PHP", "MySQL", "PWA"],
      img: lawFirmImg,
      links: [{ label: "Case study", href: "/law-firm-case-study/" }],
    },
    {
      type: "Personal project",
      title: "E-Commerce Store & Back Office",
      desc: "Online store with an admin area for orders, stock and products. A demo with test payments.",
      alt: "Catalogue page of the store with demo products and prices",
      tags: ["Next.js", "Express.js", "PostgreSQL", "Prisma"],
      img: storeImg,
      links: [{ label: "Visit", href: "https://jahanzaib-store.vercel.app/" }],
    },
    {
      type: "Personal project",
      title: "Landing Pages",
      desc: "Three practice designs, built from scratch without templates or page builders.",
      alt: "Three landing pages side by side: a nail salon, a gift studio and a kulfi brand",
      tags: ["HTML", "Tailwind CSS"],
      img: landingPagesImg,
      links: [
        { label: "LA Nails", href: "https://lanails.pages.dev/" },
        { label: "TDR Studio", href: "https://tdrstudio.pages.dev/" },
        { label: "Master Kulfi", href: "https://masterkulfi.pages.dev/" },
      ],
    },
    {
      type: "Personal project",
      title: "HabitGrid",
      desc: "Local-first habit tracker with streaks, daily notes and a yearly heatmap. No accounts, no cloud.",
      tags: ["React", "Node.js", "SQLite"],
      img: habitgridImg,
      links: [
        {
          label: "Visit",
          href: "https://github.com/Mian-M-Jahanzaib/habit-grid",
        },
      ],
    },
    {
      type: "Personal project",
      title: "DigiSphere",
      desc: "Blog platform built from scratch, with its own admin panel, SEO tools and automatic sitemap.",
      tags: ["Core PHP", "MySQL", "JavaScript"],
      img: digisphereImg,
      links: [{ label: "Visit", href: "https://digisphere.iblogger.org/" }],
    },
  ];

  const handleTouchStart = (e) => setTouchStart(e.touches[0].clientX);
  const handleTouchEnd = (e) => {
    const touchEnd = e.changedTouches[0].clientX;
    if (touchStart - touchEnd > 50) handleNext();
    if (touchStart - touchEnd < -50) handlePrev();
  };

  const handleNext = () =>
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  const handlePrev = () =>
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);

  const getCardStyle = (index) => {
    const total = projects.length;
    let position = (index - currentIndex) % total;
    if (position < 0) position += total;

    if (position === 0) {
      return "translate-x-0 scale-100 z-30 opacity-100 blur-0 shadow-[0_30px_60px_rgba(0,0,0,0.12)] cursor-default";
    } else if (position === 1) {
      return "translate-x-[40%] md:translate-x-[65%] scale-[0.8] z-20 opacity-40 blur-[3px] shadow-sm cursor-pointer hover:opacity-60";
    } else if (position === total - 1) {
      return "-translate-x-[40%] md:-translate-x-[65%] scale-[0.8] z-20 opacity-40 blur-[3px] shadow-sm cursor-pointer hover:opacity-60";
    } else {
      return "translate-x-0 scale-[0.5] z-10 opacity-0 pointer-events-none";
    }
  };

  return (
    <section
      className="py-12 md:py-16 bg-surface-container-lowest relative overflow-hidden"
      id="work"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <Reveal className="mb-8 md:mb-10">
          <h2 className="section-title text-primary">Featured Work.</h2>
        </Reveal>

        <Reveal
          className="relative w-full h-[540px] md:h-[600px] flex justify-center items-center"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {projects.map((project, index) => {
            const isCenter = index === currentIndex;
            // The picture is a link too, unless the project has several links
            const link = project.links.length === 1 ? project.links[0] : null;
            const isExternal = link?.href.startsWith("http");
            const isClickable = isCenter && link;
            const ImageWrapper = isClickable ? "a" : "div";

            return (
              <div
                key={index}
                onClick={() => {
                  if (!isCenter) setCurrentIndex(index);
                }}
                className={`absolute w-[85%] max-w-[320px] md:max-w-[450px] bg-white rounded-[2rem] p-4 border border-black/5 transition-all duration-[1200ms] ${getCardStyle(index)}`}
              >
                <ImageWrapper
                  href={isClickable ? link.href : undefined}
                  target={isClickable && isExternal ? "_blank" : undefined}
                  rel={
                    isClickable && isExternal ? "noopener noreferrer" : undefined
                  }
                  className="group/img relative block aspect-[4/3] rounded-2xl overflow-hidden mb-5 bg-black/5"
                >
                  <img
                    loading="lazy"
                    decoding="async"
                    width="450"
                    height="338"
                    className={`w-full h-full object-cover transition-transform duration-[1200ms] ${isClickable ? "group-hover/img:scale-105" : ""}`}
                    src={project.img}
                    alt={project.alt ?? project.title}
                  />

                  {isClickable && (
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/img:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-sm">
                      <div className="w-12 h-12 bg-white text-primary rounded-full flex items-center justify-center scale-75 group-hover/img:scale-100 transition-transform duration-500 shadow-xl">
                        {/* SVG Replacement */}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-6 h-6"
                        >
                          <path d="M9 5v2h6.59L4 18.59 5.41 20 17 8.41V15h2V5H9z" />
                        </svg>
                      </div>
                    </div>
                  )}
                </ImageWrapper>

                <div className="px-2 pb-2">
                  <p className="text-[10px] md:text-xs font-bold text-secondary mb-2 uppercase tracking-[0.2em]">
                    {project.type}
                  </p>
                  <div className="flex flex-col md:flex-row items-start justify-between gap-3 mb-3">
                    <h3 className="text-xl md:text-2xl font-black text-primary tracking-tight pr-2">
                      {project.title}
                    </h3>

                    {link && (
                      <div className="md:mt-1 shrink-0">
                        <PillLink
                          link={link}
                          title={project.title}
                          active={isCenter}
                        />
                      </div>
                    )}
                  </div>

                  <p className="text-xs md:text-sm text-secondary font-medium mb-4 leading-relaxed line-clamp-3">
                    {project.desc}
                  </p>

                  {!link && (
                    <div className="mb-4 flex flex-wrap gap-2">
                      {project.links.map((item) => (
                        <PillLink
                          key={item.href}
                          link={item}
                          active={isCenter}
                        />
                      ))}
                    </div>
                  )}

                  <div className="flex gap-2 flex-wrap">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 bg-black/5 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>

        <Reveal className="flex justify-center items-center gap-6 mt-6 md:mt-8 z-40 relative">
          <button
            onClick={handlePrev}
            aria-label="Previous project"
            className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center text-primary hover:bg-black/5 transition-colors"
          >
            {/* SVG Replacement */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-[1em] h-[1em] text-xl"
            >
              <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
            </svg>
          </button>

          <div className="flex gap-2">
            {projects.map((_, idx) => (
              <span
                key={idx}
                className={`w-2 h-2 rounded-full transition-all duration-[800ms] ${currentIndex === idx ? "w-6 bg-primary" : "bg-black/20"}`}
              ></span>
            ))}
          </div>

          <button
            onClick={handleNext}
            aria-label="Next project"
            className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center text-primary hover:bg-black/5 transition-colors"
          >
            {/* SVG Replacement */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-[1em] h-[1em] text-xl"
            >
              <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
            </svg>
          </button>
        </Reveal>
      </div>
    </section>
  );
};

export default Work;
