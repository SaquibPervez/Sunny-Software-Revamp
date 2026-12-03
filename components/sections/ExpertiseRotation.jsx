'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { homeCopy } from '@/data/home';

export function ExpertiseRotation() {
  const containerRef = useRef(null);
  const { orbit } = homeCopy;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const rawRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const rotate = useSpring(rawRotate, {
    stiffness: 40,
    damping: 20,
    restDelta: 0.001,
  });

  return (
    <section
      id="expertise"
      ref={containerRef}
      className="relative min-h-[170vh] bg-[#292929] flex items-center justify-center overflow-hidden"
    >
      {/* Central Content */}
      <div className="relative z-10 text-center text-white max-w-xl px-6">
        <h2 className="text-6xl md:text-7xl font-black tracking-wider leading-none mb-6 font-primary">
          {orbit.headingLine1} <br /> {orbit.headingLine2}
        </h2>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-md font-bold text-white tracking-widest font-gilroy max-w-xs mx-auto">
          {orbit.pillars.map((pillar) => (
            <span key={pillar}>
              {pillar}
              <span className="text-blue-500 text-3xl" aria-hidden="true">.</span>
            </span>
          ))}
        </div>
      </div>

      {/* Rotating Circle Container */}
      <motion.div
        style={{ rotate }}
        aria-hidden="true"
        className="absolute w-[600px] h-[600px] md:w-[800px] md:h-[800px] [--orbit-radius:230px] md:[--orbit-radius:400px] pointer-events-none will-change-transform"
      >
        {orbit.orbitImages.map((item) => {
          const cos = Math.cos((item.angle * Math.PI) / 180).toFixed(4);
          const sin = Math.sin((item.angle * Math.PI) / 180).toFixed(4);

          return (
            <div
              key={item.src}
              className="absolute top-1/2 left-1/2 w-[200px] md:w-[280px] h-[160px] md:h-[200px] rounded-2xl overflow-hidden shadow-2xl"
              style={{
                transform: `translate(calc(-50% + ${cos} * var(--orbit-radius)), calc(-50% + ${sin} * var(--orbit-radius))) rotate(${item.angle + 90}deg)`,
              }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                quality={95}
                sizes="(max-width: 768px) 400px, 600px"
                className="object-cover"
              />
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}
