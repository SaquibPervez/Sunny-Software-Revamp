'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { homeCopy } from '@/data/home';

export function IntroLoader({ onComplete }) {
  const { leftImages, rightImages } = homeCopy.loader;
  const ease = [0.22, 1, 0.36, 1];

  const leftConfigs = [
    { initialX: -300, duration: 0.9, delay: 0, zIndex: 40 },
    { initialX: -400, duration: 0.5, delay: 0.3, zIndex: 50 },
    { initialX: -400, duration: 0.5, delay: 0.6, zIndex: 60 },
  ];

  const rightConfigs = [
    { initialX: 300, duration: 0.9, delay: 0, zIndex: 0 },
    { initialX: 400, duration: 0.5, delay: 0.3, zIndex: 10 },
    { initialX: 500, duration: 0.5, delay: 0.6, zIndex: 20 },
  ];

  return (
    <section aria-label="Loading Sunny Software Inc.">
      <div className="bg-[#292929] relative w-full h-screen flex items-between justify-center overflow-hidden">
        {/* LEFT IMAGES (exact original -left-18 top-40, 880x500, rotate-[-6deg]) */}
        {leftImages.map((img, i) => {
          const cfg = leftConfigs[i];
          return (
            <motion.div
              key={img.src}
              initial={{ x: cfg.initialX, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{
                duration: cfg.duration,
                delay: cfg.delay,
                ease,
              }}
              className="absolute -left-10 sm:-left-16 lg:-left-18 top-24 sm:top-32 lg:top-40"
              style={{ zIndex: cfg.zIndex }}
            >
              <div className="relative w-[84vw] h-[52vw] sm:w-[70vw] sm:h-[42vw] lg:w-[880px] lg:h-[500px] rotate-[-6deg] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 84vw, 880px"
                  priority
                  className="object-cover"
                />
              </div>
            </motion.div>
          );
        })}

        {/* RIGHT IMAGES (exact original on desktop; scaled proportionally on mobile) */}
        {rightImages.map((img, i) => {
          const cfg = rightConfigs[i];
          return (
            <motion.div
              key={img.src}
              initial={{ x: cfg.initialX, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{
                duration: cfg.duration,
                delay: cfg.delay,
                ease,
              }}
              className="absolute -right-8 sm:-right-12 top-[62%] sm:top-[58%] lg:top-75 -translate-y-1/2"
              style={{ zIndex: cfg.zIndex }}
            >
              <div className="relative w-[84vw] h-[52vw] sm:w-[70vw] sm:h-[42vw] lg:w-[900px] lg:h-[500px] rotate-[3.5deg] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 84vw, 900px"
                  priority
                  className="object-cover"
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div className="absolute bottom-5 left-5 right-5 sm:left-auto sm:right-5 sm:w-full max-w-lg h-1 bg-[#0D1B2A] rounded-full overflow-hidden z-50">
        <motion.div
          className="h-full bg-[#EFF0EC] rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.45, ease: 'easeInOut' }}
          onAnimationComplete={() => {
            setTimeout(() => {
              onComplete?.();
            }, 150);
          }}
        />
      </motion.div>
    </section>
  );
}
