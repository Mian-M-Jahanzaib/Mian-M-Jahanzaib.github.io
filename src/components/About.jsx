import React from "react";
// eslint-disable-next-line no-unused-vars
import { m } from "framer-motion";

const steps = [
  {
    title: "Show me how you work",
    desc: "Tell me what you need, or just walk me through your current spreadsheets, papers and chats.",
  },
  {
    title: "We plan it together",
    desc: "We decide what to build first, and whether a web app or a desktop app suits you better.",
  },
  {
    title: "I build, you stay updated",
    desc: "You get clear updates along the way, so you can ask for changes while I build.",
  },
  {
    title: "One month of free support",
    desc: "I stay with you after delivery to make sure everything runs smoothly.",
  },
];

const About = () => {
  const premiumEase = [0.16, 1, 0.3, 1];
  const reveal = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: premiumEase },
  };

  return (
    <section
      className="py-12 md:py-16 bg-surface-container-lowest"
      id="about"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <m.h2
          {...reveal}
          className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-primary mb-10 md:mb-16 leading-tight tracking-tighter"
        >
          One developer, start to finish.
        </m.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <m.div
            {...reveal}
            className="space-y-5 text-base md:text-lg text-secondary font-medium leading-relaxed"
          >
            <p>
              I'm Mian Muhammad Jahanzaib, a full-stack developer from
              Pakistan. When a business runs on spreadsheets, papers, chats and
              memory, things get missed. I build internal tools that put
              everything in one place.
            </p>
            <p>
              I handle the whole project myself, from the first idea to the
              finished software, so you always talk to the person writing the
              code. It can be a web app your team opens anywhere, or a desktop
              app that works offline with no monthly fees.
            </p>
            <p>
              Not sure what you need yet? Tell me what takes most of your time,
              and I'll tell you how I would fix it.
            </p>
          </m.div>

          <m.ol {...reveal} className="space-y-6">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-5">
                <span
                  aria-hidden="true"
                  className="shrink-0 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg md:text-xl font-black text-primary mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sm md:text-base text-secondary font-medium leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </li>
            ))}
          </m.ol>
        </div>
      </div>
    </section>
  );
};

export default About;
