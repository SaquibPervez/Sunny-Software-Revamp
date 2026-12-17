'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { aboutPageData } from '@/data/about';
import { fadeUpItem, staggerContainer, VIEWPORT_ONCE } from '@/lib/motion';

export function AboutApproach() {
  const { approach } = aboutPageData;
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [targetPos, setTargetPos] = useState({ x: 480, y: 120 });
  const [smoothPos, setSmoothPos] = useState({ x: 480, y: 120 });
  const listRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const tick = () => {
      setSmoothPos((prev) => ({
        x: prev.x + (targetPos.x - prev.x) * 0.14,
        y: prev.y + (targetPos.y - prev.y) * 0.18,
      }));
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [targetPos]);

  const handleRowEnter = (index, e) => {
    setHoveredIndex(index);
    const row = e.currentTarget;
    const rowCenterY = row.offsetTop + row.offsetHeight / 2 - 100;
    const listRect = listRef.current?.getBoundingClientRect();
    const cursorX = listRect ? e.clientX - listRect.left + 32 : 480;
    setTargetPos({ x: cursorX, y: rowCenterY });
  };

  const handleListMouseMove = (e) => {
    if (!listRef.current || hoveredIndex === null) return;
    const listRect = listRef.current.getBoundingClientRect();
    setTargetPos((prev) => ({
      ...prev,
      x: e.clientX - listRect.left + 32,
    }));
  };

  return (
    <section
      aria-label="How we work"
      className="relative px-6 sm:px-10 lg:px-20 py-16 sm:py-24 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mb-10 sm:mb-14 space-y-4"
        >
          <motion.p
            variants={fadeUpItem}
            className="text-xs sm:text-sm font-bold uppercase tracking-[0.3em] text-[#415A77] font-gilroy"
          >
            Our Process
          </motion.p>
          <motion.h2
            variants={fadeUpItem}
            className="text-4xl sm:text-5xl font-normal text-[#242424] font-primary tracking-wide"
          >
            How we bring products to life
          </motion.h2>
        </motion.div>

        <div
          ref={listRef}
          onMouseMove={handleListMouseMove}
          onMouseLeave={() => setHoveredIndex(null)}
          className="relative border-b border-black/10"
        >
          {/* Cursor-following floating preview */}
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute top-0 left-0 z-50 overflow-hidden rounded-2xl shadow-2xl transition-opacity duration-300 ease-out"
            style={{
              width: '300px',
              height: '190px',
              transform: `translate3d(${smoothPos.x}px, ${smoothPos.y}px, 0) rotate(-6deg)`,
              opacity: hoveredIndex !== null ? 1 : 0,
            }}
          >
            <div className="relative w-full h-full bg-[#1B263B]">
              {approach.map((step, index) => (
                <Image
                  key={step.step}
                  src={step.image.src}
                  alt={step.image.alt}
                  fill
                  quality={95}
                  sizes="600px"
                  className={`object-cover transition-[opacity,transform] duration-500 ease-out ${
                    hoveredIndex === index
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-105'
                  }`}
                />
              ))}
            </div>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            {approach.map((step, index) => (
              <motion.div
                key={step.step}
                variants={fadeUpItem}
                onMouseEnter={(e) => handleRowEnter(index, e)}
                className="group relative py-5 sm:py-6 border-b border-black/10 sm:border-transparent cursor-pointer"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-8">
                  <span className="text-lg sm:text-2xl text-[#778DA9] font-primary group-hover:text-[#5CAEE0] transition-colors duration-300 w-10 shrink-0">
                    {step.step}
                  </span>
                  <div className="flex-1">
                    <h3 className="text-3xl sm:text-5xl font-medium tracking-tight text-[#B6BBBB] group-hover:text-[#292929] transition-colors duration-300 font-primary">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#292929]/60 leading-relaxed font-gilroy">
                      {step.body}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
