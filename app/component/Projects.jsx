'use client'
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowDownRight, MoveDownRight } from 'lucide-react';

const content = [
  {
    logoTitle: "NeuraCore Labs",
    description: "NeuraCore Labs is a technology company focused on building intelligent, scalable digital solutions that drive innovation and growth.",
    image: "https://images.unsplash.com/photo-1581182815808-b6eb627a8798?q=80&w=765&auto=format&fit=crop",
  },
  {
    logoTitle: "Truekind Skincare",
    description: "Our formula focuses on bio-available nutrients that penetrate deep into the dermal layers for long-lasting hydration.",
    image: "https://images.unsplash.com/photo-1609357912334-e96886c0212b?q=80&w=764&auto=format&fit=crop",
  },
  {
    logoTitle: "Visible Results",
    description: "Experience the transformation with our antioxidant-rich serum designed to brighten and even out skin tone.",
    image: "https://plus.unsplash.com/premium_photo-1708271587288-0d8c58bda098?q=80&w=735&auto=format&fit=crop",
  }
];

const Projects = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20
  });

  return (
    <div id="works" ref={containerRef} className="relative h-[300vh] bg-[#292929]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        {/* Main Grid Container */}
        <div className="h-full w-full mx-auto grid grid-cols-12 px-6 md:px-20 items-center gap-4">
          
          {/* LEFT: TITLE (Cols 1-4) */}
          <div className="col-span-4 h-[120px] relative">
            {content.map((item, index) => {
              const total = content.length;
              const start = index / total;
              const mid = start + (1 / total / 2);
              const end = (index + 1) / total;

              const opacity = useTransform(smoothProgress, [start, mid, end], [0, 1, 0]);
              const y = useTransform(smoothProgress, [start, mid, end], [40, 0, -40]);

              return (
                <motion.h2 
                  key={index}
                  style={{ opacity, y }}
                  className="absolute top-0 left-0 text-2xl md:text-5xl font-semibold text-white font-quantify tracking-wider whitespace-pre-line leading-tight"
                >
                  {item.logoTitle}
                </motion.h2>
              );
            })}
          </div>

          {/* CENTER: THE PILL (Cols 5-8) */}
          <div className="col-span-4 flex justify-center relative group">
              {/* Image Mask Container */}
              <div className="relative w-[220px] h-[480px] md:w-[220px] md:h-[580px] overflow-hidden rounded-full rotate-[20deg] border border-white/10 shadow-2xl bg-[#1a1a1a] cursor-none">
                  {content.map((item, index) => {
                      const total = content.length;
                      const start = index / total;
                      const mid = start + (1 / total / 2);
                      const end = (index + 1) / total;
                      const opacity = useTransform(smoothProgress, [start, mid, end], [0, 1, 0]);
                      const scale = useTransform(smoothProgress, [start, mid, end], [1.3, 1.15, 1.3]);

                      return (
                      <motion.div
                          key={index}
                          style={{ opacity, scale }}
                          className="absolute inset-0 rotate-[-12deg] origin-center"
                      >
                          <img
                            src={item.image}
                            alt="Project"
                            className="w-full h-full object-cover antialiased transform-gpu scale-150" 
                          />
                      </motion.div>
                      );
                  })}
              </div>

              {/* CENTERED BUTTON ON TOP OF IMAGE */}
              {/* <button className="absolute -bottom-2 z-30 w-20 h-20 md:w-22 md:h-22 rounded-full border border-white flex items-center justify-center cursor-pointer">
                  <MoveDownRight className="text-white w-10 h-10 group-hover:rotate-45 transition-transform duration-300" />
              </button> */}
              <motion.button
                          initial={{ opacity: 0, scale: 0.6, y: 20 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          whileHover={{ scale: 1.1, rotate: -10 }}
                          whileTap={{ scale: 0.95 }}
                          style={{ transform: "translateZ(80px)" }}
                          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute -bottom-2 z-30 w-20 h-20 md:w-22 md:h-22 rounded-full border border-white flex items-center justify-center cursor-pointer"
                        >
                          <ArrowDownRight size={50} className="text-white" />
                        </motion.button>
          </div>

          {/* RIGHT: DESCRIPTION (Cols 9-12) */}
          <div className="col-span-4 flex justify-end h-[150px] relative">
            {content.map((item, index) => {
              const total = content.length;
              const start = index / total;
              const mid = start + (1 / total / 2);
              const end = (index + 1) / total;

              const opacity = useTransform(smoothProgress, [start, mid, end], [0, 1, 0]);
              const y = useTransform(smoothProgress, [start, mid, end], [-40, 0, 40]);

              return (
                <motion.p
                  key={index}
                  style={{ opacity, y }}
                  className="absolute top-0 right-0 text-white text-xs md:text-xl leading-relaxed font-gilroy max-w-xs text-left"
                >
                  {item.description}
                </motion.p>
              );
            })}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Projects;