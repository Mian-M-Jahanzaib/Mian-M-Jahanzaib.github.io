import React from "react";
import ClientQuote from "./ClientQuote";
import Section from "./Section";

const Testimonial = () => {
  return (
    <Section id="testimonial" title="What my client says." tone="grey">
      <ClientQuote>
        <a href="/al-aliah-case-study/" className="arrow-link">
          Read the case study ⟶
        </a>
      </ClientQuote>
    </Section>
  );
};

export default Testimonial;
