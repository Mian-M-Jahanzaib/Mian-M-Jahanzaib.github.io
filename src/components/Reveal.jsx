import React from "react";
// eslint-disable-next-line no-unused-vars
import { m } from "framer-motion";
import { ease } from "../motion";

// Fades a block in when it's first scrolled into view.
// index.html uses data-reveal to show it when JavaScript is off.
const Reveal = ({ children, ...props }) => {
  return (
    <m.div
      data-reveal
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease }}
      {...props}
    >
      {children}
    </m.div>
  );
};

export default Reveal;
