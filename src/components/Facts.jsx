import React from "react";

const Facts = ({ items }) => {
  return (
    <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([term, value]) => (
        <div key={term} className="border-t border-black/10 pt-4">
          <dt className="mb-1.5 text-[10px] md:text-xs font-bold text-secondary uppercase tracking-[0.2em]">
            {term}
          </dt>
          <dd className="text-base md:text-lg font-bold text-primary leading-snug">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
};

export default Facts;
