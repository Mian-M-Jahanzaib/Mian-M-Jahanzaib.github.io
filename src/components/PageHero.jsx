import React from "react";
// eslint-disable-next-line no-unused-vars
import { m } from "framer-motion";
import { enter } from "../motion";

const PageHero = ({ eyebrow, title, lead, secondary }) => {
  return (
    <section className="hero-gradient">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-16 md:py-24">
        <m.div
          {...enter(0.2)}
          className="flex items-center gap-3 mb-4 md:mb-6"
        >
          <span className="w-8 h-[1px] bg-primary"></span>
          <p className="text-[10px] md:text-xs tracking-[0.3em] text-primary uppercase font-bold">
            {eyebrow}
          </p>
        </m.div>
        <m.h1
          {...enter(0.3)}
          className="page-title max-w-4xl"
        >
          {title}
        </m.h1>
        <m.p
          {...enter(0.45)}
          className="mt-6 md:mt-8 max-w-2xl text-lg md:text-xl text-secondary font-medium leading-relaxed"
        >
          {lead}
        </m.p>
        <m.div
          {...enter(0.55)}
          className="mt-8 md:mt-10 flex flex-wrap items-center gap-x-8 gap-y-5"
        >
          <a href="#contact" className="btn px-6 py-3">
            Tell me about your project
          </a>
          <a href={secondary.href} className="arrow-link">
            {secondary.label} ⟶
          </a>
        </m.div>
      </div>
    </section>
  );
};

export default PageHero;
