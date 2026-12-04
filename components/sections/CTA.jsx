'use client';

import { motion } from 'framer-motion';
import { MoveUpRight } from 'lucide-react';
import { homeCopy } from '@/data/home';
import { fadeUpItem, staggerContainer, VIEWPORT_ONCE } from '@/lib/motion';

export function CTA() {
  const { cta } = homeCopy;

  return (
    <section className="min-h-[55vh] sm:min-h-[75vh] bg-[#f3f4f1] flex flex-col items-center justify-center px-5 sm:px-6 py-16 text-center font-gilroy">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="max-w-4xl space-y-5 sm:space-y-6"
      >
        <motion.h2
          variants={fadeUpItem}
          className="text-4xl sm:text-5xl md:text-7xl font-normal text-[#415A77] font-primary tracking-wider leading-tight"
        >
          {cta.titleLine1} <br />
          {cta.titleLine2}
        </motion.h2>

        <motion.p
          variants={fadeUpItem}
          className="text-[#292929] text-base sm:text-lg md:text-xl font-semibold max-w-lg mx-auto leading-relaxed"
        >
          {cta.subtitle}
        </motion.p>

        <motion.div variants={fadeUpItem} className="pt-6 flex justify-center">
          <a
            href="#contact"
            className="flex items-center gap-4 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#292929] rounded-full px-2 py-1"
          >
            <span className="text-lg font-semibold tracking-wide text-[#292929] group-hover:text-[#778DA9] transition-colors duration-300 font-gilroy">
              {cta.buttonLabel}
            </span>

            <span className="relative w-12 h-12 rounded-full bg-[#292929] flex items-center justify-center overflow-hidden">
              <MoveUpRight
                size={22}
                strokeWidth={2.5}
                className="relative z-10 text-white group-hover:rotate-45 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                aria-hidden="true"
              />
            </span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
