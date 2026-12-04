'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { GoArrowDownLeft } from 'react-icons/go';
import { siteConfig } from '@/data/site';
import { homeCopy } from '@/data/home';
import { SunnyLogo } from '@/components/ui/SunnyLogo';
import { EASE_EDITORIAL } from '@/lib/motion';

const SLIDE_VARIANTS = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: { ease: EASE_EDITORIAL, duration: 0.5 },
  },
  exit: {
    x: '100%',
    transition: { ease: 'easeInOut', duration: 0.4 },
  },
};

export function MenuOverlay({ onClose }) {
  const pathname = usePathname();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleNavigate = (e, href) => {
    const hashIndex = href.indexOf('#');
    if (pathname === '/' && hashIndex !== -1) {
      e.preventDefault();
      const targetId = href.slice(hashIndex);
      onClose();
      setTimeout(() => {
        document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 200);
      return;
    }
    onClose();
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      variants={SLIDE_VARIANTS}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-[200] bg-[#292929] text-white flex flex-col px-6 lg:px-18 overscroll-contain overflow-y-auto"
    >
      <div className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-2 items-start pt-10 pb-28 lg:pt-20 lg:pb-8">
        {/* LEFT SIDE: Image with Tilt */}
        <div className="hidden lg:flex flex-col gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.8 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }}
            className="relative h-[58vh] perspective-1000"
          >
            <Image
              src={homeCopy.menu.featureImage}
              alt={homeCopy.menu.featureAlt}
              fill
              quality={95}
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#292929]/40 to-transparent pointer-events-none rounded-2xl" />
          </motion.div>

          <div className="relative">
            <motion.button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              initial={{ opacity: 0, scale: 0.6, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              whileHover={{ scale: 1.1, rotate: -10 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
              className="absolute cursor-pointer w-26 h-26 -bottom-6 -right-16 rounded-full flex items-center justify-center border-2 border-white bg-[#292929]/60 z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CAEE0]"
            >
              <GoArrowDownLeft size={60} className="text-white" aria-hidden="true" />
            </motion.button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="flex justify-end items-end"
          >
            <p className="mt-8 text-md text-white font-semibold leading-relaxed tracking-widest font-gilroy max-w-sm">
              {homeCopy.menu.tagline}
            </p>
          </motion.div>
        </div>

        {/* RIGHT SIDE: Navigation Headings */}
        <nav className="flex flex-col gap-4 items-end text-right">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="lg:hidden mb-6 w-12 h-12 rounded-full border border-white/40 flex items-center justify-center text-white cursor-pointer"
          >
            <GoArrowDownLeft size={26} aria-hidden="true" />
          </button>

          {siteConfig.navLinks.map((item, i) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.35 + i * 0.08,
                duration: 0.7,
                ease: EASE_EDITORIAL,
              }}
              className="group cursor-pointer"
            >
              <Link
                href={item.href}
                onClick={(e) => handleNavigate(e, item.href)}
                className="block text-4xl sm:text-6xl lg:text-[4.8rem] font-normal tracking-wider group-hover:italic font-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
              >
                {item.label}
              </Link>
            </motion.div>
          ))}
        </nav>
      </div>

      {/* Bottom Watermark Logo */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.45 }}
        transition={{ delay: 0.8 }}
        className="pointer-events-none"
      >
        <SunnyLogo
          surface="dark"
          width={230}
          height={75}
          className="absolute bottom-6 left-6 w-[140px] sm:w-[200px] lg:w-[230px] h-auto object-contain"
        />
      </motion.div>
    </motion.div>
  );
}
