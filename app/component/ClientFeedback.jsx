'use client'
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    id: "mason",
    name: "Mason Reed",
    title: "Founder & CEO",
    company: "ElevateX Technologies",
    quote: "Working with Web n App Agency was seamless. Their team combined design and development perfectly to create a product that truly performs.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
  },
  {
    id: "aisha",
    name: "Aisha Khan",
    title: "Head of Marketing",
    company: "Zeno Growth",
    quote: "Their iterative approach and deep understanding of UX helped us launch a high-converting platform ahead of schedule.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop", 
  },
  {
    id: "hamza",
    name: "Hamza Siddiqui",
    title: "Creative Director",
    company: "PixelForge Studio",
    quote: "Their ability to translate ideas into visually stunning and highly functional designs exceeded our expectations.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop",
  }
];

const TestimonialGrid = () => {
  const [index, setIndex] = useState(0);
  const active = testimonials[index];
  
  const springTransition = {
    type: "spring",
    stiffness: 150,
    damping: 25,
    mass: 1.2
  };

  return (
    <section className="min-h-screen bg-[#f3f4f1] flex items-center justify-start px-10 md:px-20 font-gilroy">
      <div className="max-w-7xl w-full grid grid-cols-12 gap-10 items-end">
        
        {/* IMAGE GROUP: justify-start keeps everything to the left */}
      <div className="col-span-12 md:col-span-6 flex items-end justify-start gap-4 h-[550px] relative overflow-visible">
  
  {[...testimonials].sort((a, b) => (a.id === active.id ? 1 : -1)).map((person) => {
    const isActive = person.id === active.id;
    
    return (
      <motion.div
        layout
        key={person.id}
        onClick={() => setIndex(testimonials.findIndex(t => t.id === person.id))}
        transition={springTransition}
        className={`
          relative cursor-pointer shrink-0
          ${isActive 
            ? "w-[300px] h-full z-20" 
            : "w-32 h-20 md:w-42 md:h-8 z-10 "
          }
        `}
      >
        <motion.img 
          layout="position"
          src={person.image} 
          className="w-full h-full object-cover pointer-events-none rounded-[2.5rem]" 
        />
        
        {isActive && (
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[#778da9be] absolute -top-10 -left-36 text-[20rem] font-serif pointer-events-none leading-none"
          >
           ❜❜
          </motion.span>
        )}
      </motion.div>
    );
  })}
</div>

        {/* TEXT CONTENT: Remains on the right of the images */}
        <div className="col-span-12 md:col-span-6 flex flex-col justify-start items-end gap-6 relative w-full">
         <div className="col-span-12 md:col-span-4 flex flex-col justify-center items-end">
  <AnimatePresence mode="wait">
    <motion.div
      key={active.id}
      className="flex flex-col items-end"
    >
      {/* QUOTE & COMPANY: Slide in from the Right */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col items-end mb-6"
      >
        <p className="text-xl md:text-lg text-[rgb(41,41,41)] leading-relaxed italic font-semibold max-w-sm text-end mb-22">
          {active.quote}
        </p>

        <h1 className="font-bold text-lg text-end">
          {active.company}
          <span className="block font-normal">{active.title}</span>
        </h1>
      </motion.div>

      {/* NAME: Slide in from the Bottom */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.6, delay: 0.1, ease: "circOut" }}
      >
        <p className="text-7xl font-bold text-[#778DA9] tracking-wide uppercase leading-[0.9] font-quantify text-end">
          {active.name.split(' ')[0]} { }
          {active.name.split(' ')[1]}
        </p>
      </motion.div>
    </motion.div>
  </AnimatePresence>
</div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialGrid;