'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { aboutPageData } from '@/data/about';
import { fadeUpItem, staggerContainer, VIEWPORT_ONCE } from '@/lib/motion';

function TiltCard({ index, value }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), {
    stiffness: 200,
    damping: 20,
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      variants={fadeUpItem}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      className="group relative rounded-2xl bg-[#f3f4f1] border border-black/10 p-6 sm:p-8 space-y-4 transition-shadow duration-500 hover:shadow-2xl"
    >
      <p className="text-xs font-bold uppercase tracking-widest text-[#415A77]">
        0{index + 1}
      </p>
      <h3 className="text-2xl sm:text-3xl font-normal text-[#242424] font-primary tracking-wide group-hover:text-[#415A77] transition-colors duration-300">
        {value.title}
      </h3>
      <p className="text-base text-[#292929]/80 leading-relaxed font-gilroy">
        {value.body}
      </p>
    </motion.div>
  );
}

export function AboutValues() {
  const { values } = aboutPageData;

  return (
    <section
      aria-label="Our values"
      className="px-6 sm:px-10 lg:px-20 py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto space-y-8 sm:space-y-12">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="max-w-2xl space-y-4"
        >
          <motion.p
            variants={fadeUpItem}
            className="text-xs sm:text-sm font-bold uppercase tracking-[0.3em] text-[#415A77] font-gilroy"
          >
            What we optimize for
          </motion.p>
          <motion.h2
            variants={fadeUpItem}
            className="text-4xl sm:text-5xl font-normal text-[#242424] font-primary tracking-wide"
          >
            The values that guide us
          </motion.h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 [perspective:1200px]"
        >
          {values.map((value, i) => (
            <TiltCard key={value.title} index={i} value={value} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
