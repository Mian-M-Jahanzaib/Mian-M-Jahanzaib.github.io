import React from "react";
import { SERVICES } from "../links";

const ServiceLinks = ({ exclude }) => {
  const services = SERVICES.filter(({ href }) => href !== exclude);

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {services.map(({ href, label, desc }) => (
        <li key={href}>
          <a
            href={href}
            className="lift group flex h-full items-start justify-between gap-4 rounded-3xl bg-white border border-black/5 p-5 md:p-6 shadow-sm"
          >
            <span>
              <span className="block text-base md:text-lg font-black text-primary">
                {label}
              </span>
              <span className="mt-1 block text-sm text-secondary font-medium">
                {desc}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="text-primary transition-transform duration-500 group-hover:translate-x-1"
            >
              ⟶
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
};

export default ServiceLinks;
