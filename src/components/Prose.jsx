import React from "react";

const Prose = ({ children }) => {
  return (
    <div className="text-links space-y-5 text-base md:text-lg text-secondary font-medium leading-relaxed">
      {children}
    </div>
  );
};

export default Prose;
