'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { aboutPageData } from '@/data/about';
import { fadeUpItem, staggerContainer, VIEWPORT_ONCE } from '@/lib/motion';

export function AboutStory() {
  const { story } = aboutPageData;
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Counter-directional parallax for the two images
  const yA = useTransform(scrollYProgress, [0, 1], [-50, 80]);
  const yB = useTransform(scrollYProgress, [0, 1], [80, -50]);
  const scaleA = useTransform(scrollYProgress, [0, 0.45], [0.92, 1]);
  const scaleB = useTransform(scrollYProgress, [0.5, 1], [0.92, 1]);

  return (
    <section
      id="about-story"
      ref={sectionRef}
      aria-label="Our story"
      className="px-6 sm:px-10 lg:px-20 py-16 sm:py-28"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
        {/* Sticky editorial text */}
        <div className="lg:sticky lg:top-32">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="space-y-8"
          >
            <motion.p
              variants={fadeUpItem}
              className="text-xs sm:text-sm font-bold uppercase tracking-[0.3em] text-[#415A77] font-gilroy"
            >
              Our Story
            </motion.p>
            <motion.h2
              variants={fadeUpItem}
              className="text-4xl sm:text-5xl md:text-6xl font-normal text-[#242424] font-primary tracking-wide leading-[1.15]"
            >
              {story.heading}
            </motion.h2>
            {story.paragraphs.map((paragraph) => (
              <motion.p
                key={paragraph.slice(0, 24)}
                variants={fadeUpItem}
                className="text-base sm:text-lg text-[#292929]/80 leading-relaxed font-gilroy"
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>
        </div>

        {/* Parallax image stack */}
        <div className="flex flex-col gap-10 sm:gap-16">
          <motion.div
            style={{ y: yA, scale: scaleA }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl will-change-transform"
          >
            <Image
              src={story.images[0].src}
              alt={story.images[0].alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={90}
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0F19]/60 to-transparent p-4">
              <p className="rounded-full bg-[#0B0F19]/60 backdrop-blur-sm px-4 py-1.5 w-fit text-xs sm:text-sm font-semibold text-white font-gilroy">
                {story.images[0].label}
              </p>
            </div>
          </motion.div>

          <motion.div
            style={{ y: yB, scale: scaleB }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.15 }}
            className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl lg:ml-20 will-change-transform"
          >
            <Image
              src={story.images[1].src}
              alt={story.images[1].alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={90}
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0F19]/60 to-transparent p-4">
              <p className="rounded-full bg-[#0B0F19]/60 backdrop-blur-sm px-4 py-1.5 w-fit text-xs sm:text-sm font-semibold text-white font-gilroy">
                {story.images[1].label}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
