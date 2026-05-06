'use client'
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';

const BrandSection = () => {
  // --- New Logic for Hover ---
  const [hoveredImage, setHoveredImage] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };
  // ---------------------------

  const figmaTransition = { duration: 1, ease: [0.16, 1, 0.3, 1] };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: figmaTransition }
  };

  return (
    <motion.section 
    id="agency"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
      onMouseMove={handleMouseMove} // Track mouse movement
      className="px-6 py-24 lg:px-20 lg:py-40 min-h-screen flex items-center relative"
    >
      {/* Floating Image Preview */}
      <AnimatePresence>
        {hoveredImage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              rotate: 0,
              x: mousePos.x - 100, 
              y: mousePos.y - 150 
            }}
            exit={{ opacity: 0, scale: 0.8, rotate: 5 }}
            transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.5 }}
            className="fixed pointer-events-none z-[60] w-48 h-50 overflow-hidden"
            style={{ left: 0, top: 0 }}
          >
            <img src={hoveredImage} alt="Preview" className="w-full h-full object-cover" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-y-20">
        
        {/* Left Side: CTA */}
        <motion.div variants={itemVariants} className="lg:col-span-3 flex items-end">
          <button className="group flex items-center gap-3 pl-10 pr-2 rounded-full cursor-pointer font-gilroy">
            <span className="text-md font-semibold tracking-widest text-[#292929]">Know More</span>
            <div className="w-8 h-8 rounded-full flex items-center justify-center border border-gray-900 group-hover:rotate-45 transition-transform">
              <ArrowDownRight size={20} />
            </div>
          </button>
        </motion.div>

        {/* Center/Right Side: Copy */}
        <div className="lg:col-span-9 flex flex-col gap-10">
          
          {/* Top subtle paragraph */}
          <motion.p variants={itemVariants} className="text-xl font-semibold text-[#292929] max-w-xs self-end text-right lg:text-left lg:self-right font-gilroy">
            We believe thoughtful design <br /> and technology drive meaningful brand experiences.
          </motion.p>

          {/* Main Manifesto */}
          <div className="flex flex-col gap-10">
            <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-normal text-[#292929] leading-[1.1] tracking-mormal max-w-3xl font-quantify">
              Driven by excellence, we bring together expertise in branding, design, and development to 
              <span 
                className="text-[#778DA9] cursor-pointer"
                onMouseEnter={() => setHoveredImage("/brand/image2.svg")} 
                onMouseLeave={() => setHoveredImage(null)}
              > create cohesive </span> 
              and high-performing <br /> digital solutions.
            </motion.h2>

            <motion.h3 variants={itemVariants} className="text-4xl md:text-5xl font-normal text-[#292929] leading-[1.1] tracking-normal max-w-3xl font-quantify">
              We help 
              <span 
                className="text-[#778DA9] cursor-pointer"
                onMouseEnter={() => setHoveredImage("/brand/image1.svg")} 
                onMouseLeave={() => setHoveredImage(null)}
              > global brands </span> 
              unlock <br /> growth and realize their true potential.
            </motion.h3>
          </div>

        </div>

      </div>
    </motion.section>
  );
};

export default BrandSection;