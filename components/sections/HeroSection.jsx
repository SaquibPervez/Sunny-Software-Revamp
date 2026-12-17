'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { MoveDownRight } from 'lucide-react';
import { homeCopy } from '@/data/home';
import { EASE_EDITORIAL, ROLL_DURATION, ROLL_EASE } from '@/lib/motion';

export function HeroSection() {
  const { hero } = homeCopy;
  const shouldReduceMotion = useReducedMotion();

  const container = {
    // Second half of the loading screen: the hero starts parked just below
    // the viewport and rolls up in sync with the loader lifting off, so
    // the entire screen moves as one continuous sheet.
    hidden: { y: shouldReduceMotion ? 0 : '100dvh' },
    visible: {
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : ROLL_DURATION,
        ease: ROLL_EASE,
        staggerChildren: 0.15,
        delayChildren: shouldReduceMotion ? 0 : 0.8,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.0, ease: EASE_EDITORIAL } },
  };

  return (
    <motion.section
      id="hero"
      initial="hidden"
      animate="visible"
      variants={container}
      className="min-h-screen flex flex-col items-center justify-center px-6 lg:px-20 bg-[var(--bg-primary)] text-center overflow-hidden relative"
    >
      <div className="max-w-6xl w-full flex flex-col items-center font-primary pt-24 sm:pt-28 pb-10 sm:pb-0">
        {/* Heading with embedded crisp project mockups - Centered */}
        <motion.h1
          variants={item}
          className="text-4xl sm:text-5xl md:text-7xl font-semi-bold text-[var(--text-primary)] tracking-tight flex flex-wrap justify-center items-center gap-x-2.5 sm:gap-x-4 gap-y-2.5 sm:gap-y-2 leading-[1.15]"
        >
          <span>{hero.lineStart}</span>
          <motion.span
            whileHover={{ scale: 1.05 }}
            className="relative w-16 h-11 sm:w-20 sm:h-14 md:w-36 md:h-22 rounded-md overflow-hidden shadow-md inline-block shrink-0"
          >
            <Image
              src={hero.leftPillImage}
              alt={hero.leftPillAlt}
              fill
              quality={95}
              sizes="(max-width: 768px) 220px, 420px"
              priority
              className="object-cover"
            />
          </motion.span>
          <span>{hero.lineMiddle}</span>
          <span>{hero.lineEnd}</span>
          <motion.span
            whileHover={{ scale: 1.05 }}
            className="relative w-16 h-11 sm:w-20 sm:h-14 md:w-36 md:h-22 rounded-md overflow-hidden shadow-md inline-block shrink-0"
          >
            <Image
              src={hero.rightPillImage}
              alt={hero.rightPillAlt}
              fill
              quality={95}
              sizes="(max-width: 768px) 220px, 420px"
              priority
              className="object-cover"
            />
          </motion.span>
        </motion.h1>

        {/* Description & Scroll Button - Right-aligned just like original */}
        <div className="flex flex-col justify-end items-start sm:items-end w-full mt-4 sm:mt-5">
          <motion.p
            variants={item}
            className="text-base sm:text-lg md:text-[1.09rem] text-[var(--text-primary)] font-semibold max-w-sm leading-relaxed font-gilroy text-start"
          >
            {hero.subheadline}
          </motion.p>

          <motion.button
            type="button"
            aria-label="Scroll down to explore Sunny Software"
            onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            whileHover={{ scale: 1.1, rotate: -10 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
            className="cursor-pointer self-end sm:self-auto mt-8 md:mr-50 w-20 h-20 sm:w-24 sm:h-24 md:w-26 md:h-26 rounded-full flex items-center justify-center border-2 border-[#292929] z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#292929]"
          >
            <MoveDownRight size={36} className="sm:w-11 sm:h-11 text-[#292929] font-normal stroke-1" aria-hidden="true" />
          </motion.button>
        </div>
      </div>
    </motion.section>
  );
}
