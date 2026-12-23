import React from "react";
// Added LazyMotion and domAnimation for huge bundle savings
import { MotionConfig, LazyMotion, domAnimation } from "framer-motion";
import Hero from "./components/Hero";
import Stack from "./components/Stack";
import BackToTop from "./components/BackToTop";

// Imported directly (not lazily) so every section is in the pre-rendered HTML
import Services from "./components/Services";
import Work from "./components/Work";
import Testimonial from "./components/Testimonial";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <div className="antialiased font-body-md text-body-md text-on-surface bg-surface min-h-screen">
          <main>
            <Hero />
            <Stack />
            <Services />
            <Work />
            <Testimonial />
            <About />
            <Contact />
          </main>
          <Footer />

          <BackToTop />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
