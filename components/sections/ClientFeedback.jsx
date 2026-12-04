'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { clientTestimonials } from '@/data/testimonials';
import { SPRING_CARD } from '@/lib/motion';

export function ClientFeedback() {
  const [index, setIndex] = useState(0);
  const active = clientTestimonials[index];
  const nameParts = active.name.split(' ');

  return (
    <section
      id="reviews"
      aria-label="Client testimonials"
      className="min-h-screen bg-[#f3f4f1] flex items-center justify-start px-5 sm:px-10 md:px-20 py-16 sm:py-20 font-gilroy overflow-hidden"
    >
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-y-8 sm:gap-10 items-end">
        {/* IMAGE GROUP: Smooth morphing rounded avatars + tall active portrait */}
        <div className="lg:col-span-6 min-w-0 flex items-end justify-start gap-1.5 sm:gap-3 h-[280px] sm:h-[440px] lg:h-[520px] relative overflow-hidden lg:overflow-visible">
          {[...clientTestimonials]
            .sort((a, b) => (a.id === active.id ? 1 : b.id === active.id ? -1 : 0))
            .map((person) => {
              const isActive = person.id === active.id;

              return (
                <motion.button
                  layout
                  type="button"
                  key={person.id}
                  onClick={() =>
                    setIndex(clientTestimonials.findIndex((t) => t.id === person.id))
                  }
                  aria-label={`View review from ${person.name}`}
                  aria-pressed={isActive}
                  transition={SPRING_CARD}
                  className={`relative cursor-pointer shrink-0 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#415A77] ${
                    isActive
                      ? 'w-[132px] sm:w-[240px] lg:w-[270px] h-full z-20 rounded-[2rem] sm:rounded-[2.5rem] shadow-xl'
                      : 'w-8 h-8 sm:w-14 sm:h-14 lg:w-16 lg:h-16 z-10 rounded-full opacity-80 hover:opacity-100 transition-opacity'
                  }`}
                >
                  <motion.div layout="position" className="relative w-full h-full">
                    <Image
                      src={person.image}
                      alt={`${person.name}, ${person.title} at ${person.company}`}
                      fill
                      quality={95}
                      sizes={isActive ? '600px' : '160px'}
                      className="object-cover object-top pointer-events-none"
                    />
                  </motion.div>

                  {isActive && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      aria-hidden="true"
                      className="hidden sm:block text-[#778da9be] absolute -top-10 -left-36 text-[20rem] font-serif pointer-events-none leading-none select-none"
                    >
                      ❜❜
                    </motion.span>
                  )}
                </motion.button>
              );
            })}
        </div>

        {/* TEXT CONTENT: Right side */}
        <div className="lg:col-span-6 flex flex-col justify-start items-start lg:items-end gap-6 relative w-full min-w-0">
          <AnimatePresence mode="wait">
            <motion.div key={active.id} className="flex flex-col items-start lg:items-end w-full">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="flex flex-col items-start lg:items-end w-full mb-6"
              >
                <p className="text-base sm:text-xl md:text-lg text-[rgb(41,41,41)] leading-relaxed italic font-semibold w-full max-w-sm text-left lg:text-end mb-8 sm:mb-16 lg:mb-22 break-words">
                  {active.quote}
                </p>

                <h3 className="font-bold text-base sm:text-lg text-left lg:text-end">
                  {active.company}
                  <span className="block font-normal">{active.title}</span>
                </h3>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.55, delay: 0.08, ease: 'circOut' }}
                className="w-full"
              >
                <p className="text-3xl sm:text-6xl lg:text-7xl font-bold text-[#778DA9] tracking-wide uppercase leading-[0.95] font-primary text-left lg:text-end break-words">
                  {nameParts[0]} {nameParts.slice(1).join(' ')}
                </p>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
