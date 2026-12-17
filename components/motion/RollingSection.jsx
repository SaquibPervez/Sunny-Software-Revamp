'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_SMOOTH } from '@/lib/motion';

/**
 * Wraps a home section so it rolls up into place the first time the user
 * scrolls near it (same "rolling screen" feel as the loader → hero
 * handoff).
 *
 * The trigger watches the OUTER, untransformed layout container, not the
 * transformed content — and the roll travel is capped at 40vh instead of
 * 100% of the section's own height. Without that, tall sections hid their
 * content 100%-of-height below the layout box, so scrolling through the
 * section's layout space showed an empty white region until the
 * (transformed) element finally tripped whileInView. Now the roll is
 * armed the moment 10% of the section's layout space enters the viewport
 * (plus a 10% pre-arm margin), so content is already rolling in by the
 * time the user reaches it.
 *
 * Reduced-motion users get the static section (no roll).
 */
export function RollingSection({ children, className }) {
  const shouldReduceMotion = useReducedMotion();
  const layoutRef = useRef(null);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || armed) return;
    const node = layoutRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setArmed(true);
          observer.disconnect();
        }
      },
      // threshold 0: fires the instant ANY part of the layout box is in
      // the (extended) viewport — never leaves a long empty region.
      // +10% bottom margin: arms the roll slightly BEFORE the user
      // reaches the section, so it settles right as they arrive.
      { threshold: 0, rootMargin: '0px 0px 10% 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldReduceMotion, armed]);

  return (
    <div ref={layoutRef} className={className}>
      {shouldReduceMotion ? (
        <div>{children}</div>
      ) : (
        <motion.div
          initial={{ y: '40vh' }}
          animate={armed ? { y: 0 } : false}
          transition={{ duration: 0.8, ease: EASE_SMOOTH }}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
