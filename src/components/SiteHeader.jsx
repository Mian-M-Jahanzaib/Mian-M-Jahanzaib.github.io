import React from "react";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
];

// Top bar for every page except the homepage, which has its own hero navigation
const SiteHeader = () => {
  return (
    <header className="bg-surface-container-lowest border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 h-16 md:h-20 flex items-center justify-between gap-4">
        <a
          href="/"
          className="text-sm md:text-lg font-bold text-primary tracking-tight"
        >
          Mian Muhammad Jahanzaib
        </a>
        <nav aria-label="Main" className="flex items-center gap-8">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="nav-link hidden md:inline"
            >
              {label}
            </a>
          ))}
          <a href="#contact" className="btn px-5 py-2.5">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
};

export default SiteHeader;
