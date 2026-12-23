import React from "react";
// eslint-disable-next-line no-unused-vars
import { m } from "framer-motion";
import { UPWORK_URL } from "../links";

const Testimonial = () => {
  const premiumEase = [0.16, 1, 0.3, 1];

  return (
    <section
      className="py-12 md:py-16 bg-surface-container-low"
      id="testimonial"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <m.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: premiumEase }}
          className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-primary mb-10 md:mb-16 leading-tight tracking-tighter"
        >
          What my client says.
        </m.h2>

        <m.figure
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: premiumEase }}
          className="bg-white rounded-3xl p-8 md:p-12 border border-black/5 shadow-sm"
        >
          <blockquote className="text-xl md:text-3xl font-bold text-primary leading-snug tracking-tight">
            “He understood our needs very well and delivered software that is
            professional, user-friendly, efficient, and extremely helpful for
            our daily property management operations.”
          </blockquote>
          <figcaption className="mt-8 md:mt-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-base md:text-lg font-black text-primary">
                Sumbal K.
              </p>
              <p className="text-sm md:text-base text-secondary font-medium">
                Admin Manager, Al Aliah International
              </p>
            </div>
            <a
              href={UPWORK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start md:self-auto inline-flex items-center px-5 py-2.5 border border-primary/20 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest text-primary"
            >
              Verified on Upwork
            </a>
          </figcaption>
        </m.figure>
      </div>
    </section>
  );
};

export default Testimonial;
