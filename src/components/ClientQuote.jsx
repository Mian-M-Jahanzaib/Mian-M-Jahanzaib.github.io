import React from "react";
import { UPWORK_URL } from "../links";

// The note about the family connection has to stay next to the quote
const ClientQuote = ({ on = "grey", children }) => {
  return (
    <figure
      className={`rounded-3xl p-8 md:p-12 border border-black/5 ${on === "grey" ? "bg-white shadow-sm" : "bg-surface-container-low"}`}
    >
      <blockquote className="text-xl md:text-3xl font-bold text-primary leading-snug tracking-tight">
        “He understood our needs very well and delivered software that is
        professional, user-friendly, efficient, and extremely helpful for our
        daily property management operations.”
      </blockquote>
      <figcaption className="mt-8 md:mt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <p className="text-base md:text-lg font-black text-primary">
            Sumbal K.
          </p>
          <p className="text-sm md:text-base text-secondary font-medium">
            Admin Manager, Al Aliah International
          </p>
          <p className="text-sm md:text-base text-secondary font-medium">
            Sumbal is a relative of mine and introduced me to the company.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 lg:shrink-0">
          {children}
          <a
            href={UPWORK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-5 py-2.5 border border-primary/20 hover:bg-primary hover:text-white hover:border-primary transition-colors rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest text-primary"
          >
            Verified on Upwork
          </a>
        </div>
      </figcaption>
    </figure>
  );
};

export default ClientQuote;
