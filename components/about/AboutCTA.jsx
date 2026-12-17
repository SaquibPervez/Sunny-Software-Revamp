'use client';

import Link from 'next/link';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { MoveUpRight } from 'lucide-react';
import { aboutPageData } from '@/data/about';
import { fadeUpItem, staggerContainer, VIEWPORT_ONCE } from '@/lib/motion';

export function AboutCTA() {
  const { cta } = aboutPageData;

  // Magnetic button: the link eases toward the cursor, springs back on leave
  const btnMx = useMotionValue(0);
  const btnMy = useMotionValue(0);
  const btnX = useSpring(btnMx, { stiffness: 200, damping: 18, mass: 0.4 });
  const btnY = useSpring(btnMy, { stiffness: 200, damping: 18, mass: 0.4 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    btnMx.set((e.clientX - rect.left - rect.width / 2) * 0.35);
    btnMy.set((e.clientY - rect.top - rect.height / 2) * 0.35);
  };

  const handleMouseLeave = () => {
    btnMx.set(0);
    btnMy.set(0);
  };

  return (
    <section
      aria-label="Start a conversation"
      className="px-5 sm:px-8 lg:px-20 pb-10 sm:pb-16"
    >
      <div className="max-w-6xl mx-auto">
        <div className="relative rounded-[2.5rem] bg-[#292929] overflow-hidden px-6 py-16 sm:px-12 sm:py-24 text-center">
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 1.5 }}
            className="absolute -top-48 left-1/2 -translate-x-1/2 w-[36rem] h-[36rem] rounded-full bg-[#5CAEE0]/20 blur-[130px]"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="relative flex flex-col items-center space-y-6"
          >
            <motion.h2
              variants={fadeUpItem}
              className="text-4xl sm:text-5xl md:text-6xl font-normal text-[#EFF0EC] font-primary tracking-wide leading-tight max-w-3xl"
            >
              {cta.title}
            </motion.h2>
            <motion.p
              variants={fadeUpItem}
              className="text-base sm:text-lg text-white/60 max-w-lg leading-relaxed font-gilroy"
            >
              {cta.subtitle}
            </motion.p>

            <motion.div
              variants={fadeUpItem}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="pt-4"
            >
              <motion.div
                style={{ x: btnX, y: btnY }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <Link
                  href={cta.href}
                  className="group inline-flex items-center gap-3 rounded-full px-3 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CAEE0]"
                >
                  <span className="text-lg sm:text-xl font-semibold tracking-wide text-white group-hover:text-[#5CAEE0] transition-colors duration-300 font-gilroy">
                    {cta.button}
                  </span>
                  <span className="relative w-12 h-12 rounded-full bg-[#5CAEE0] flex items-center justify-center overflow-hidden">
                    <MoveUpRight
                      size={22}
                      strokeWidth={2.5}
                      className="text-[#0B0F19] group-hover:rotate-45 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
