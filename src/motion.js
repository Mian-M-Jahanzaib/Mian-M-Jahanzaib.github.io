// Shared by every animation, so all pages move the same way
export const ease = [0.16, 1, 0.3, 1];

// Hero text slides up on load. It doesn't fade, so it's readable straight away.
export const enter = (delay) => ({
  initial: { y: 20 },
  animate: { y: 0 },
  transition: { duration: 0.8, delay, ease },
});
