'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { homeCopy } from '@/data/home';
import { fadeUpItem, staggerContainer, VIEWPORT_ONCE } from '@/lib/motion';

export function BrandSection() {
  const [hoveredPreview, setHoveredPreview] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { manifesto } = homeCopy;

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  return (
    <motion.section
      id="agency"
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={staggerContainer}
      onMouseMove={handleMouseMove}
      className="px-6 py-16 sm:py-24 lg:px-20 lg:py-40 md:min-h-screen flex items-center relative"
    >
      {/* Floating High-Res Project Preview */}
      <AnimatePresence>
        {hoveredPreview && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{
              opacity: 1,
              scale: 1,
              rotate: 0,
              x: mousePos.x - 100,
              y: mousePos.y - 150,
            }}
            exit={{ opacity: 0, scale: 0.8, rotate: 5 }}
            transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.5 }}
            className="hidden lg:block fixed pointer-events-none z-[60] w-60 h-44 rounded-xl overflow-hidden shadow-2xl"
            style={{ left: 0, top: 0 }}
          >
            <Image
              src={hoveredPreview.src}
              alt={hoveredPreview.alt}
              fill
              quality={95}
              sizes="480px"
              className="object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-y-20">
        {/* Left Side: CTA */}
        <motion.div variants={fadeUpItem} className="lg:col-span-3 flex items-end order-2 lg:order-1">
          <a
            href="#capabilities"
            className="group flex items-center gap-3 pl-0 lg:pl-10 pr-2 rounded-full cursor-pointer font-gilroy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#292929]"
          >
            <span className="text-md font-semibold tracking-widest text-[#292929]">
              {manifesto.ctaLabel}
            </span>
            <span className="w-8 h-8 rounded-full flex items-center justify-center border border-gray-900 group-hover:rotate-45 transition-transform">
              <ArrowDownRight size={20} aria-hidden="true" />
            </span>
          </a>
        </motion.div>

        {/* Center/Right Side: Copy */}
        <div className="lg:col-span-9 flex flex-col gap-8 sm:gap-10 order-1 lg:order-2">
          <motion.p
            variants={fadeUpItem}
            className="text-base sm:text-xl font-semibold text-[#292929] max-w-xs lg:self-end text-left font-gilroy"
          >
            {manifesto.eyebrowCopy}
          </motion.p>

          <div className="flex flex-col gap-8 sm:gap-10">
            <motion.h2
              variants={fadeUpItem}
              className="text-3xl sm:text-4xl md:text-5xl font-normal text-[#292929] leading-[1.15] md:leading-[1.1] max-w-3xl font-primary"
            >
              {manifesto.firstHeadlinePrefix}{' '}
              <span
                className="text-[#778DA9] cursor-pointer"
                onMouseEnter={() =>
                  setHoveredPreview({
                    src: manifesto.firstHighlightImage,
                    alt: 'Skillseval.ai preview',
                  })
                }
                onMouseLeave={() => setHoveredPreview(null)}
              >
                {manifesto.firstHighlight}
              </span>{' '}
              {manifesto.firstHeadlineSuffix}
            </motion.h2>

            <motion.h3
              variants={fadeUpItem}
              className="text-3xl sm:text-4xl md:text-5xl font-normal text-[#292929] leading-[1.15] md:leading-[1.1] max-w-3xl font-primary"
            >
              {manifesto.secondHeadlinePrefix}{' '}
              <span
                className="text-[#778DA9] cursor-pointer"
                onMouseEnter={() =>
                  setHoveredPreview({
                    src: manifesto.secondHighlightImage,
                    alt: 'TrueCare National preview',
                  })
                }
                onMouseLeave={() => setHoveredPreview(null)}
              >
                {manifesto.secondHighlight}
              </span>{' '}
              {manifesto.secondHeadlineSuffix}
            </motion.h3>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
