'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { partnerLogos, techStackLogos } from '@/data/partners';

function MarqueeBand({ items, x, rotationClass, blendLogos = false }) {
  return (
    <div className={`w-[115%] bg-[#D7DCDF] overflow-hidden py-3 sm:py-4 ${rotationClass}`}>
      <motion.div
        style={{ x }}
        className="flex w-max whitespace-nowrap items-center gap-8 sm:gap-12 md:gap-16 px-4 sm:px-6"
      >
        {[0, 1, 2, 3].map((copyIndex) => (
          <React.Fragment key={copyIndex}>
            {items.map((logo) => (
              <div
                key={`${copyIndex}-${logo.src}`}
                className="relative w-28 h-11 sm:w-36 sm:h-14 md:w-44 md:h-16 flex-shrink-0"
              >
                <Image
                  src={logo.src}
                  alt={copyIndex === 0 ? logo.alt : ''}
                  aria-hidden={copyIndex > 0 ? true : undefined}
                  fill
                  quality={95}
                  sizes="(max-width: 768px) 160px, 200px"
                  className={`object-contain ${blendLogos ? 'mix-blend-multiply' : ''}`}
                  priority={copyIndex === 0}
                />
              </div>
            ))}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
}

export function MarqueeBrands() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const x1 = useSpring(useTransform(scrollYProgress, [0, 1], ['0%', '-25%']), {
    stiffness: 50,
    damping: 20,
  });
  const x2 = useSpring(useTransform(scrollYProgress, [0, 1], ['-25%', '0%']), {
    stiffness: 50,
    damping: 20,
  });

  return (
    <section
      ref={containerRef}
      aria-label="Trusted partners and engineering stack"
      className="mt-8 sm:mt-20 overflow-hidden flex flex-col items-center justify-center gap-14 sm:gap-24 py-12 sm:py-20"
    >
      <MarqueeBand
        items={partnerLogos}
        x={x1}
        rotationClass="rotate-[-4deg]"
        blendLogos
      />
      <MarqueeBand
        items={techStackLogos}
        x={x2}
        rotationClass="rotate-[5deg]"
      />
    </section>
  );
}
