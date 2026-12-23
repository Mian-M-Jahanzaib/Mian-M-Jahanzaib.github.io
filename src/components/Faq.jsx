import React from "react";
import Section from "./Section";

const Faq = ({ items, tone }) => {
  return (
    <Section id="faq" title="Questions clients ask." tone={tone}>
      <div className="divide-y divide-black/10 border-y border-black/10">
        {items.map(({ q, a }) => (
          <details key={q} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 md:py-6 [&::-webkit-details-marker]:hidden">
              <h3 className="text-lg md:text-xl font-black text-primary">{q}</h3>
              <span
                aria-hidden="true"
                className="shrink-0 text-2xl leading-none text-primary transition-transform duration-500 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="text-links max-w-3xl pb-6 md:pb-8 text-base md:text-lg text-secondary font-medium leading-relaxed">
              {a}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
};

export default Faq;
