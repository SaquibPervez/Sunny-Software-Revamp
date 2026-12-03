'use client';

import { MotionConfig } from 'framer-motion';

/**
 * Wraps interactive sections with OS reduced-motion respect.
 */
export function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
