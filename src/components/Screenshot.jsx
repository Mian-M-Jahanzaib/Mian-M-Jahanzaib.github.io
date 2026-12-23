import React from "react";

const Screenshot = ({
  small,
  large,
  height,
  alt,
  caption,
  sizes = "(min-width: 1280px) 1088px, 90vw",
  eager = false,
}) => {
  return (
    <figure>
      <img
        src={large}
        srcSet={`${small} 800w, ${large} 1600w`}
        sizes={sizes}
        width="1600"
        height={height}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="w-full h-auto rounded-3xl border border-black/10 shadow-[0_20px_40px_rgba(0,0,0,0.06)]"
      />
      {caption && (
        <figcaption className="mt-3 text-sm text-secondary font-medium">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

export default Screenshot;
