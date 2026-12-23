import React from "react";
import About from "../components/About";
import Contact from "../components/Contact";
import Faq from "../components/Faq";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Stack from "../components/Stack";
import Testimonial from "../components/Testimonial";
import Work from "../components/Work";

const questions = [
  {
    q: "How much does a project cost?",
    a: "Every project is different, so I give you a quote instead of a fixed price. Tell me what you need by email, WhatsApp or Upwork, and I'll price it from there.",
  },
  {
    q: "How long does a project take?",
    a: "Small projects usually take one to two weeks. Bigger ones take about a month to six weeks.",
  },
  {
    q: "How can I trust you with my project?",
    a: (
      <>
        Start with a short paid trial. I build one small part of your project,
        so you can see my work and how I communicate before you decide on the
        rest. You can also read how I built systems for a{" "}
        <a href="/al-aliah-case-study/">property company</a> and a{" "}
        <a href="/law-firm-case-study/">US law firm</a>, or hire me through
        Upwork, which holds a fixed-price payment while you review the work.
      </>
    ),
  },
  {
    q: "Should I get a web app or a desktop app?",
    a: (
      <>
        A <a href="/web-apps/">web app</a> suits a team that needs the same
        information anywhere, including on phones. A{" "}
        <a href="/desktop-apps/">desktop app</a> suits one office that wants to
        work offline with no monthly fees. I build both and can help you
        choose.
      </>
    ),
  },
  {
    q: "What does the free month of support include?",
    a: "Small changes and fixes to what I built for you, such as removing something you don't need, changing how something looks or fixing a problem.",
  },
];

const Home = () => {
  return (
    <main>
      <Hero />
      <Stack />
      <Services />
      <Work />
      <Testimonial />
      <About />
      <Faq items={questions} tone="grey" />
      <Contact />
    </main>
  );
};

export default Home;
