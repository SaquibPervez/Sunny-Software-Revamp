'use client'
import React from 'react';
import { motion } from 'framer-motion';
import { MoveDownRight } from 'lucide-react';

const HeroSection = () => {
  const figmaTransition = { duration: 1.2, ease: [0.16, 1, 0.3, 1] };

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: figmaTransition }
  };

  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={container}
     className="min-h-screen flex flex-col items-center justify-center px-6 lg:px-20 bg-[var(--bg-primary)] text-center overflow-hidden relative"
    >
      <div className="max-w-6xl flex flex-col items-center font-quantify pt-28">

        {/* Heading with embedded images - Centered */}
        <motion.h1
          variants={item}
          className="text-5xl md:text-7xl font-semi-bold text-[var(--text-primary)] tracking-wide flex flex-wrap justify-center items-center gap-x-4 gap-y-2 "
        >
          Futuristic Digital
          <motion.span 
            whileHover={{ scale: 1.05 }}
            className="w-16 h-12 md:w-32 md:h-20 rounded-md overflow-hidden shadow-inner"
          >
            <img src="/hero/orange.png" alt="" className="w-full h-full object-cover" />
          </motion.span>
         Experiences where Technology
          <motion.span 
            whileHover={{ scale: 1.05 }}
            className="w-16 h-12 md:w-32 md:h-20 rounded-md overflow-hidden shadow-inner"
          >
            <img src="/hero/purple.png" alt="" className="w-full h-full object-cover" />
          </motion.span>
          meets Emotion
        </motion.h1>

        {/* Description - Centered */}
        <div className="flex flex-col justify-end items-end w-full">
        <motion.p
          variants={item}
          className="text-lg md:text-[1.09rem] text-[var(--text-primary)] font-semibold max-w-sm leading-relaxed font-gilroy text-start"
        >
          Blending strategy, design, and <br /> technology to build impactful<br /> digital products.
        </motion.p>

         <motion.div 
          variants={item}
          className="mt-15 mr-60 relative flex items-center justify-center group cursor-pointer"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        >
          {/* Animated Outer Ring */}
          <motion.div 
          animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="absolute w-24 h-24 border-2 border-black  rounded-full"
          />
          
          {/* Inner Interactive Circle */}
       <motion.div
  className="rounded-full flex items-center justify-center text-black relative z-10"
  initial={{ opacity: 0, scale: 0.6 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
  whileHover={{ scale: 1.1, rotate: -10 }}
>
  <motion.div
    animate={{ y: [0, -6, 0] }}   // floating effect
    transition={{
      repeat: Infinity,
      duration: 2,
      ease: "easeInOut",
    }}
  >
    <MoveDownRight size={50} strokeWidth={1} />
  </motion.div>
</motion.div>
        </motion.div>
        </div>

        </div>
    </motion.section>
  );
};

export default HeroSection;