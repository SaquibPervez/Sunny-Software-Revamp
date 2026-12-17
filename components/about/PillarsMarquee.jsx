'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { aboutPageData } from '@/data/about';

export function PillarsMarquee() {
  const { marquee } = aboutPageData;
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const x = useSpring(
    useTransform(scrollYProgress, [0, 1], ['0%', '-50%']),
    { stiffness: 50, damping: 20 }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Capability pillars"
      className="relative overflow-hidden py-10 sm:py-16"
    >
      <div className="rotate-[-3deg] scale-x-[1.06] bg-[#D7DCDF] overflow-hidden py-4 sm:py-6 shadow-lg">
        <motion.div
          style={{ x }}
          className="flex w-max whitespace-nowrap items-center gap-10 sm:gap-16 px-6 will-change-transform"
        >
          {[0, 1].map((copyIndex) => (
            <div
              key={copyIndex}
              aria-hidden={copyIndex > 0 ? true : undefined}
              className="flex items-center gap-10 sm:gap-16"
            >
              {marquee.items.map((item) => (
                <span
                  key={item}
                  className="text-3xl sm:text-5xl text-[#415A77] font-primary tracking-wide"
                >
                  {item}
                  <span className="text-[#5CAEE0] text-2xl sm:text-4xl" aria-hidden="true">
                    .
                  </span>
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
