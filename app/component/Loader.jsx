'use client'
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const ProfessionalLoader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        // Random increments for a more "natural" loading feel
        return prev + Math.floor(Math.random() * 5) + 1;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-[var(--bg-primary)] flex flex-col items-center justify-center">
      
      {/* 1. Center Logo Animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative mb-12"
      >
        {/* Pulsing ring around logo */}
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.5, 0.2] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute inset-0"
        />
        
        <div className="relative p-6">
          <Image 
            src="/logo.svg" // Ensure your logo is in the public folder
            alt="Logo" 
            width={260} 
            height={260}
            className="object-contain"
          />
        </div>
      </motion.div>

      {/* 3. Bottom Right Professional Counter */}
      <div className="absolute bottom-12 right-12 flex flex-col items-end">
        <div className="flex items-baseline gap-1">
          <motion.span 
            className="text-9xl font-black text-[var(--text-primary)] tracking-tighter "
          >
            {progress}
          </motion.span>
          <span className="text-5xl font-bold text-[var(--text-secondary)] font-quantify">%</span>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalLoader;