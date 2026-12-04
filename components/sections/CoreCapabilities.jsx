'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { capabilitiesIntro, capabilitiesList } from '@/data/services';
import { VIEWPORT_ONCE } from '@/lib/motion';

export function CoreCapabilities() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [targetPos, setTargetPos] = useState({ x: 420, y: 0 });
  const [smoothPos, setSmoothPos] = useState({ x: 420, y: 0 });
  const listRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const animate = () => {
      setSmoothPos((prev) => ({
        x: prev.x + (targetPos.x - prev.x) * 0.14,
        y: prev.y + (targetPos.y - prev.y) * 0.18,
      }));
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [targetPos]);

  const handleRowEnter = (index, e) => {
    setHoveredIndex(index);
    const row = e.currentTarget;
    const rowCenterY = row.offsetTop + row.offsetHeight / 2 - 90;
    const listRect = listRef.current?.getBoundingClientRect();
    const cursorX = listRect ? e.clientX - listRect.left + 28 : 420;
    setTargetPos({ x: cursorX, y: rowCenterY });
  };

  const handleListMouseMove = (e) => {
    if (!listRef.current || hoveredIndex === null) return;
    const listRect = listRef.current.getBoundingClientRect();
    setTargetPos((prev) => ({
      ...prev,
      x: e.clientX - listRect.left + 28,
    }));
  };

  return (
    <section
      id="capabilities"
      className="relative max-w-7xl mx-auto px-5 sm:px-6 py-16 sm:py-24 font-gilroy overflow-visible"
    >
      <motion.div
        className="mb-8 sm:mb-12 text-center flex justify-start sm:justify-end"
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        viewport={VIEWPORT_ONCE}
      >
        <p className="text-base sm:text-lg text-[#292929] max-w-xs font-semibold text-start">
          {capabilitiesIntro}
        </p>
      </motion.div>

      <motion.div
        className="mb-8 sm:mb-12 text-center flex justify-center"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        viewport={VIEWPORT_ONCE}
      >
        <h2 className="text-4xl sm:text-5xl md:text-[3.75rem] text-[#415A77] font-normal tracking-wide font-primary">
          Core Capabilities
        </h2>
      </motion.div>

      {/* Capability List + Aligned Floating Preview */}
      <div
        ref={listRef}
        onMouseMove={handleListMouseMove}
        onMouseLeave={() => setHoveredIndex(null)}
        className="relative max-w-3xl mx-auto border-b border-gray-200"
      >
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute top-0 left-0 z-50 overflow-hidden rounded-2xl shadow-2xl transition-opacity duration-300 ease-out rotate-[-5deg]"
          style={{
            width: '280px',
            height: '180px',
            transform: `translate3d(${smoothPos.x}px, ${smoothPos.y}px, 0)`,
            opacity: hoveredIndex !== null ? 1 : 0,
          }}
        >
          <div className="relative w-full h-full bg-[#1B263B]">
            {capabilitiesList.map((item, index) => (
              <Image
                key={item.title}
                src={item.image}
                alt={item.title}
                fill
                quality={95}
                sizes="560px"
                className={`object-cover transition-[opacity,transform] duration-500 ease-out ${
                  hoveredIndex === index
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-105'
                }`}
              />
            ))}
          </div>
        </div>

        {capabilitiesList.map((item, index) => (
          <div
            key={item.title}
            onMouseEnter={(e) => handleRowEnter(index, e)}
            className="group relative py-3 sm:py-4 cursor-pointer transition-colors duration-300"
          >
            <div className="flex items-center justify-center">
              <h3 className="text-2xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#B6BBBB] group-hover:text-[#292929] transition-colors font-primary text-center">
                {item.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
