'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { aboutPageData } from '@/data/about';
import { fadeUpItem, staggerContainer, VIEWPORT_ONCE } from '@/lib/motion';

function StatCounter({ stat }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, stat.value, {
      duration: 1.8,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, stat.value]);

  return (
    <span ref={ref}>
      {display}
      {stat.suffix || ''}
    </span>
  );
}

export function AboutStats() {
  const { stats } = aboutPageData;

  return (
    <section
      aria-label="Company by the numbers"
      className="relative bg-[#292929] py-20 sm:py-28 overflow-hidden"
    >
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 1.5 }}
        className="absolute w-[32rem] h-[32rem] rounded-full bg-[#5CAEE0]/15 blur-[130px] -top-40 right-0"
      />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12"
        >
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={fadeUpItem} className="text-center">
              <p className="text-6xl sm:text-7xl md:text-8xl font-normal text-[#EFF0EC] font-primary tracking-tight">
                <StatCounter stat={stat} />
              </p>
              <p className="mt-4 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-white/50 font-gilroy">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
