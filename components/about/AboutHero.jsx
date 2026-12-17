'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { MoveDownRight } from 'lucide-react';
import { aboutPageData } from '@/data/about';
import { EASE_EDITORIAL } from '@/lib/motion';

const wordStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } },
};

const wordReveal = {
  hidden: { y: '115%', rotate: 2 },
  visible: {
    y: 0,
    rotate: 0,
    transition: { duration: 0.9, ease: EASE_EDITORIAL },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_EDITORIAL } },
};

function InteractiveWord({ word, index }) {
  return (
    <motion.span
      variants={wordReveal}
      whileHover={{ y: -6, rotate: -1.5 }}
      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
      className="group/word relative mr-[0.28em] cursor-default inline-block"
    >
      <span className="relative z-10 transition-colors duration-300 group-hover/word:text-[#415A77]">
        {word}
      </span>
      {/* Underline sweep on hover */}
      <span
        aria-hidden="true"
        className="absolute left-0 right-0 bottom-[0.04em] h-[0.12em] scale-x-0 origin-left bg-[#5CAEE0] transition-transform duration-300 ease-out group-hover/word:scale-x-100"
      />
      {index === 0 && (
        <span
          aria-hidden="true"
          className="absolute -top-1 -left-2 w-2 h-2 rounded-full bg-[#5CAEE0]"
        />
      )}
    </motion.span>
  );
}

function RotatingBadge() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 1, ease: EASE_EDITORIAL, delay: 1.1 }}
      className="hidden lg:flex absolute right-8 xl:right-20 bottom-24 w-40 h-40 items-center justify-center"
    >
      <motion.svg
        viewBox="0 0 100 100"
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <path
            id="about-badge-circle"
            d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
          />
        </defs>
        <text className="fill-[#415A77] font-gilroy text-[8.5px] font-bold uppercase tracking-[0.22em]">
          <textPath href="#about-badge-circle">
            Sunny Software · Product Studio · Digital Excellence ·
          </textPath>
        </text>
      </motion.svg>
      <motion.span
        animate={{ rotate: [0, -10, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="w-14 h-14 rounded-full bg-[#292929] flex items-center justify-center"
      >
        <MoveDownRight size={22} className="text-[#5CAEE0]" aria-hidden="true" />
      </motion.span>
    </motion.div>
  );
}

export function AboutHero() {
  const { hero } = aboutPageData;

  // Mouse parallax: content and ambient layers drift on opposite axes
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const contentSpringX = useSpring(mx, { stiffness: 40, damping: 20 });
  const contentX = useTransform(contentSpringX, (v) => v * 14);
  const contentSpringY = useSpring(my, { stiffness: 40, damping: 20 });
  const contentY = useTransform(contentSpringY, (v) => v * 14);
  const glowSpringX = useSpring(mx, { stiffness: 30, damping: 24 });
  const glowX = useTransform(glowSpringX, (v) => v * -46);
  const glowSpringY = useSpring(my, { stiffness: 30, damping: 24 });
  const glowY = useTransform(glowSpringY, (v) => v * -46);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="about-hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 sm:px-10 lg:px-20 pt-36 pb-20 overflow-hidden bg-[#EFF0EC]"
    >
      {/* Ambient parallax layers */}
      <motion.div
        style={{ x: glowX, y: glowY }}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute w-96 h-96 sm:w-[34rem] sm:h-[34rem] rounded-full bg-[#5CAEE0]/15 blur-[120px] top-24 -left-20 sm:-left-40 will-change-transform"
      />
      <motion.div
        style={{ x: glowX, y: glowY }}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, scale: [1, 1.12, 1] }}
        transition={{
          opacity: { duration: 1.5 },
          scale: { duration: 9, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute w-80 h-80 sm:w-[26rem] sm:h-[26rem] rounded-full bg-[#D7DCDF] blur-[100px] bottom-8 right-0 sm:-right-32 will-change-transform"
      />
      {/* Faint grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(36,36,36,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(36,36,36,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,black,transparent)]"
      />

      <div className="relative max-w-6xl w-full grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 items-end">
        <motion.div
          style={{ x: contentX, y: contentY }}
          className="flex flex-col items-start gap-8 will-change-transform"
        >
          <motion.div
            variants={wordStagger}
            initial="hidden"
            animate="visible"
            className="flex items-center gap-3"
          >
            <motion.span
              variants={fadeUp}
              className="h-[2px] w-10 bg-[#5CAEE0]"
              aria-hidden="true"
            />
            <motion.p
              variants={fadeUp}
              className="text-xs sm:text-sm font-bold uppercase tracking-[0.3em] text-[#415A77] font-gilroy"
            >
              {hero.eyebrow}
            </motion.p>
          </motion.div>

          <h1 className="text-[2.6rem] sm:text-6xl md:text-7xl lg:text-[4.75rem] font-normal text-[#242424] font-primary tracking-tight leading-[1.12]">
            {hero.lines.map((line) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  variants={wordStagger}
                  initial="hidden"
                  animate="visible"
                  className="flex flex-wrap"
                >
                  {line.split(' ').map((word, i, arr) => (
                    <InteractiveWord
                      key={`${word}-${i}`}
                      word={i === arr.length - 1 ? word : `${word} `}
                      index={i}
                    />
                  ))}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            variants={wordStagger}
            initial="hidden"
            animate="visible"
            className="max-w-xl text-base sm:text-lg text-[#292929]/80 leading-relaxed font-gilroy"
          >
            {hero.intro}
          </motion.p>

          {/* Scroll cue */}
          <motion.div
            variants={wordStagger}
            initial="hidden"
            animate="visible"
            className="mt-2 flex items-center gap-4"
          >
            <motion.button
              type="button"
              aria-label="Scroll down to explore Sunny Software"
              onClick={() =>
                document
                  .querySelector('#about-story')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              whileHover={{ scale: 1.12, rotate: -8 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
              className="cursor-pointer w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-[#292929] bg-[#EFF0EC] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#292929]"
            >
              <MoveDownRight
                size={26}
                className="text-[#292929]"
                aria-hidden="true"
              />
            </motion.button>
            <div className="flex flex-col gap-2">
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] text-[#415A77] font-gilroy">
                Scroll
              </p>
              <span className="relative h-[2px] w-24 bg-[#292929]/15 overflow-hidden">
                <motion.span
                  aria-hidden="true"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-y-0 w-1/2 bg-[#5CAEE0]"
                />
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <RotatingBadge />
    </section>
  );
}
