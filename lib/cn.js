/**
 * Join conditional class names cleanly without external runtime overhead.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
