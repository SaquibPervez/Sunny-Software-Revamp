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
      className="min-h-screen bg-[#f3f4f1] flex items-center justify-start px-6 sm:px-10 md:px-20 py-20 font-gilroy overflow-hidden"
    >
      <div className="max-w-7xl w-full grid grid-cols-12 gap-10 items-end">
        {/* IMAGE GROUP: Smooth morphing rounded avatars + tall active portrait */}
        <div className="col-span-12 lg:col-span-6 flex items-end justify-start gap-2 sm:gap-3 h-[340px] sm:h-[520px] relative overflow-visible">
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
                      ? 'w-[140px] sm:w-[270px] h-full z-20 rounded-[2.5rem] shadow-xl'
                      : 'w-9 h-9 sm:w-16 sm:h-16 z-10 rounded-full opacity-80 hover:opacity-100 transition-opacity'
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
        <div className="col-span-12 lg:col-span-6 flex flex-col justify-start items-end gap-6 relative w-full min-w-0">
          <AnimatePresence mode="wait">
            <motion.div key={active.id} className="flex flex-col items-end w-full">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="flex flex-col items-end w-full mb-6"
              >
                <p className="text-lg sm:text-xl md:text-lg text-[rgb(41,41,41)] leading-relaxed italic font-semibold max-w-sm text-end mb-12 sm:mb-22">
                  {active.quote}
                </p>

                <h3 className="font-bold text-lg text-end">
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
                <p className="text-4xl sm:text-6xl lg:text-7xl font-bold text-[#778DA9] tracking-wide uppercase leading-[0.95] font-primary text-end break-words">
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
