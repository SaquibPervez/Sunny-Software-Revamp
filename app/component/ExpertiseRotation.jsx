'use client'
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import Image from 'next/image';

const ExpertiseRotation = () => {
  const containerRef = useRef(null);

  // 1. Track scroll progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // 2. Map scroll to rotation
  const rawRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  // 3. APPLY SMOOTH SPRING (The Secret Sauce)
  // stiffness: higher = faster response, damping: higher = less bounce
  const rotate = useSpring(rawRotate, {
    stiffness: 40,
    damping: 20,
    restDelta: 0.001
  });

  const items = [
    { src: '/expertise/1.png', angle: 0 },
    { src: '/expertise/2.png', angle: 60 },
    { src: '/expertise/3.png', angle: 120 },
    { src: '/expertise/4.png', angle: 180 },
    { src: '/expertise/5.png', angle: 240 },
    { src: '/expertise/6.png', angle: 300 },
  ];

  return (
    <section
      ref={containerRef}
      className="relative min-h-[170vh] bg-[#292929] flex items-center justify-center overflow-hidden"
    >
      {/* Central Content */}
      <div className="relative z-10 text-center text-white max-w-xl px-6">
        <h2 className="text-6xl md:text-7xl font-black tracking-wider leading-none mb-6 font-quantify">
          Professional <br /> Expertise
        </h2>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-md font-bold text-white tracking-widest font-gilroy max-w-xs mx-auto">

          <span>Figma<span className="text-blue-600 text-3xl">.</span></span>
          <span>Framer<span className="text-blue-600 text-3xl">.</span></span>
          <span>Spline<span className="text-blue-600 text-3xl">.</span></span>
          <span>Unicorn Studio<span className="text-blue-600 text-3xl">.</span></span>
          <span>Jitter Animations<span className="text-blue-600 text-3xl">.</span></span>
          <span>Framer Motion<span className="text-blue-600 text-3xl">.</span></span>

        </div>
      </div>

      {/* Rotating Circle Container */}
      <motion.div
        style={{ rotate }}
        className="absolute w-[600px] h-[600px] md:w-[800px] md:h-[800px] pointer-events-none will-change-transform"
      >
        {items.map((item, index) => {
          const radius = typeof window !== 'undefined' && window.innerWidth < 768 ? 250 : 400;
          const x = Math.cos((item.angle * Math.PI) / 180) * radius;
          const y = Math.sin((item.angle * Math.PI) / 180) * radius;

          return (
            <motion.div
              key={index}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] md:w-[280px] h-[200px] md:h-[220px] overflow-hidden"
              style={{
                x,
                y,
                rotate: item.angle + 90,
              }}
            >
              <Image
                src={item.src}
                alt="Work"
                width={400}
                height={400}
                className="w-full h-full object-contain transition-all duration-500 antialiased transform-gpu"
              />
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default ExpertiseRotation;