import React from "react";

// Cards sit on the opposite tone of their section
const Cards = ({ items, columns = 2, on = "grey" }) => {
  return (
    <ul
      className={`grid gap-4 md:gap-6 md:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}
    >
      {items.map(({ title, desc }) => (
        <li
          key={title}
          className={`lift rounded-3xl p-6 md:p-8 border border-black/5 ${on === "grey" ? "bg-white shadow-sm" : "bg-surface-container-low"}`}
        >
          <h3 className="text-lg md:text-xl font-black text-primary mb-2">
            {title}
          </h3>
          <p className="text-sm md:text-base text-secondary font-medium leading-relaxed">
            {desc}
          </p>
        </li>
      ))}
    </ul>
  );
};

export default Cards;
