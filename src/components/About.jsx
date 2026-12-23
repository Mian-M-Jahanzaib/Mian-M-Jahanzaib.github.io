import React from "react";
import Prose from "./Prose";
import Section from "./Section";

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
  return (
    <Section id="about" title="One developer, start to finish.">
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        <Prose>
          <p>
            I'm Mian Muhammad Jahanzaib, a full-stack developer from
            Pakistan. When a business runs on spreadsheets, papers, chats and
            memory, things get missed. I build{" "}
            <a href="/internal-tools/">internal tools</a> that put everything
            in one place.
          </p>
          <p>
            I handle the whole project myself, from the first idea to the
            finished software, so you always talk to the person writing the
            code. It can be a <a href="/web-apps/">web app</a> your team opens
            anywhere, or a <a href="/desktop-apps/">desktop app</a> that
            works offline with no monthly fees.
          </p>
          <p>
            Not sure what you need yet? Tell me what takes most of your time,
            and I'll tell you how I would fix it.
          </p>
        </Prose>

        <ol className="space-y-6">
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
        </ol>
      </div>
    </Section>
  );
};

export default About;
