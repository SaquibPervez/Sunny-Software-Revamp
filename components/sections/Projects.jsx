'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { portfolioProjects } from '@/data/portfolio';
import { EASE_EDITORIAL } from '@/lib/motion';

function ProjectTitle({ title, index, total, smoothProgress }) {
  const start = index / total;
  const step = 1 / total;
  const fadeIn = start + step * 0.14;
  const fadeOut = start + step * 0.86;
  const end = (index + 1) / total;

  const opacity = useTransform(
    smoothProgress,
    [start, fadeIn, fadeOut, end],
    [index === 0 ? 1 : 0, 1, 1, index === total - 1 ? 1 : 0],
  );
  const y = useTransform(smoothProgress, [start, fadeIn, fadeOut, end], [40, 0, 0, -40]);

  return (
    <motion.h2
      style={{ opacity, y }}
      className="absolute top-0 left-0 text-2xl md:text-5xl font-semibold text-white font-primary tracking-wider whitespace-pre-line leading-tight"
    >
      {title}
    </motion.h2>
  );
}

function ProjectImage({ item, index, total, smoothProgress }) {
  const start = index / total;
  const step = 1 / total;
  const fadeIn = start + step * 0.14;
  const fadeOut = start + step * 0.86;
  const end = (index + 1) / total;

  const opacity = useTransform(
    smoothProgress,
    [start, fadeIn, fadeOut, end],
    [index === 0 ? 1 : 0, 1, 1, index === total - 1 ? 1 : 0],
  );
  const scale = useTransform(smoothProgress, [start, fadeIn, fadeOut, end], [1.22, 1.08, 1.08, 1.22]);

  return (
    <motion.div
      style={{ opacity, scale }}
      className="absolute inset-0 rotate-[-12deg] origin-center"
    >
      <Image
        src={item.image}
        alt={item.title}
        fill
        quality={95}
        sizes="(max-width: 768px) 520px, 800px"
        className="object-cover antialiased transform-gpu scale-135"
      />
    </motion.div>
  );
}

function ProjectDescription({ description, index, total, smoothProgress }) {
  const start = index / total;
  const step = 1 / total;
  const fadeIn = start + step * 0.14;
  const fadeOut = start + step * 0.86;
  const end = (index + 1) / total;

  const opacity = useTransform(
    smoothProgress,
    [start, fadeIn, fadeOut, end],
    [index === 0 ? 1 : 0, 1, 1, index === total - 1 ? 1 : 0],
  );
  const y = useTransform(smoothProgress, [start, fadeIn, fadeOut, end], [-40, 0, 0, 40]);

  return (
    <motion.p
      style={{ opacity, y }}
      className="absolute top-0 right-0 text-white text-xs md:text-xl leading-relaxed font-gilroy max-w-xs text-left"
    >
      {description}
    </motion.p>
  );
}

export function Projects() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
  });

  const items = portfolioProjects.slice(0, 6);

  return (
    <section
      id="works"
      ref={containerRef}
      aria-label="Sunny Software signature works"
      className="relative h-[420vh] bg-[#292929]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden pt-24 pb-8">
        <div className="h-full w-full mx-auto grid grid-cols-12 px-6 md:px-20 items-center gap-4">
          {/* LEFT: TITLE (Cols 1-4) */}
          <div className="col-span-4 h-[120px] relative">
            {items.map((item, index) => (
              <ProjectTitle
                key={item.id}
                title={item.title}
                index={index}
                total={items.length}
                smoothProgress={smoothProgress}
              />
            ))}
          </div>

          {/* CENTER: THE PILL (Cols 5-8) */}
          <div className="col-span-4 flex justify-center relative group">
            <div className="relative w-[195px] h-[380px] md:w-[220px] md:h-[490px] overflow-hidden rounded-full rotate-[20deg] border border-white/10 shadow-2xl bg-[#1a1a1a]">
              {items.map((item, index) => (
                <ProjectImage
                  key={item.id}
                  item={item}
                  index={index}
                  total={items.length}
                  smoothProgress={smoothProgress}
                />
              ))}
            </div>

            <motion.a
              href="https://sunnysoftwareinc.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Explore Sunny Software projects"
              initial={{ opacity: 0, scale: 0.6, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              whileHover={{ scale: 1.1, rotate: -10 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
              className="absolute -bottom-3 z-30 w-18 h-18 md:w-22 md:h-22 rounded-full border border-white flex items-center justify-center cursor-pointer bg-[#292929]/50"
            >
              <ArrowDownRight size={46} className="text-white" aria-hidden="true" />
            </motion.a>
          </div>

          {/* RIGHT: DESCRIPTION (Cols 9-12) */}
          <div className="col-span-4 flex justify-end h-[150px] relative">
            {items.map((item, index) => (
              <ProjectDescription
                key={item.id}
                description={item.description}
                index={index}
                total={items.length}
                smoothProgress={smoothProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
