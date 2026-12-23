import React, { Children } from "react";
import Reveal from "./Reveal";

const tones = {
  white: "bg-surface-container-lowest",
  grey: "bg-surface-container-low",
};

// Every block inside a section fades in on its own.
// "split" puts the heading beside the content on large screens.
const Section = ({ id, title, intro, tone = "white", split, children }) => {
  return (
    <section id={id} className={`py-12 md:py-16 ${tones[tone]}`}>
      <div
        className={`max-w-7xl mx-auto px-6 md:px-12 lg:px-24 ${split ? "grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16" : ""}`}
      >
        <Reveal className={split ? "" : "mb-10 md:mb-16"}>
          <h2 className="section-title text-primary">{title}</h2>
          {intro && (
            <p className="text-links mt-4 max-w-3xl text-base md:text-lg text-secondary font-medium leading-relaxed">
              {intro}
            </p>
          )}
        </Reveal>
        <div className="space-y-10 md:space-y-14">
          {Children.map(children, (child) => (
            <Reveal>{child}</Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Section;
