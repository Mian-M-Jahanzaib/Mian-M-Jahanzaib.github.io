import React from "react";
// LazyMotion and domAnimation keep the animation bundle small
import { MotionConfig, LazyMotion, domAnimation } from "framer-motion";
import BackToTop from "./components/BackToTop";
import Footer from "./components/Footer";

// Shared shell for every page in src/pages
function App({ children }) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <div className="antialiased font-body-md text-body-md text-on-surface bg-surface min-h-screen">
          {children}
          <Footer />
          <BackToTop />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
