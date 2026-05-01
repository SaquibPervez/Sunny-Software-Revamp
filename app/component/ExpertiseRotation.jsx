'use client'
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ExpertiseRotation = () => {
  const containerRef = useRef(null);
  
  // 1. Track scroll progress through the section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // 2. Map scroll to a 360-degree rotation
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  const items = [
    { src: '/loader/left/image1.png', angle: 0 },
    { src: '/loader/left/image2.png', angle: 60 },
    { src: '/loader/left/image3.png', angle: 120 },
    { src: '/loader/right/image1.png', angle: 180 },
    { src: '/loader/right/image2.png', angle: 240 },
    { src: '/loader/right/image3.png', angle: 300 },
  ];

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-[150vh] bg-[#292929] flex items-center justify-center overflow-hidden"
    >
      {/* Central Content */}
      <div className="relative z-10 text-center text-white max-w-xl px-6">
        <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-6 font-quantify">
          Professional <br /> Expertise
        </h2>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm font-bold text-gray-400 uppercase tracking-widest font-gilroy">
          <span>Figma</span> • <span>Framer</span> • <span>Spline</span> • 
          <span>Unicorn Studio</span> • <span>Jitter Animations</span> • 
          <span>Framer Motion</span>
        </div>
      </div>

      {/* Rotating Circle Container */}
      <motion.div 
        style={{ rotate }} 
        className="absolute w-[600px] h-[600px] md:w-[800px] md:h-[800px] pointer-events-none"
      >
        {items.map((item, index) => {
          // Math to position items in a circle
          const radius = typeof window !== 'undefined' && window.innerWidth < 768 ? 250 : 400;
          const x = Math.cos((item.angle * Math.PI) / 180) * radius;
          const y = Math.sin((item.angle * Math.PI) / 180) * radius;

          return (
            <motion.div
              key={index}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-56 md:w-56 md:h-72 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-[#333]"
              style={{
                x,
                y,
                rotate: item.angle + 90, // Tilt image to face center
              }}
            >
              <img 
                src={item.src} 
                alt="Work" 
                className="w-full h-full object-cover transition-all duration-500" 
              />
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default ExpertiseRotation;