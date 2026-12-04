'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, ArrowDownRight } from 'lucide-react';
import { SunnyLogo } from '@/components/ui/SunnyLogo';
import { MenuOverlay } from '@/components/layout/MenuOverlay';
import { EASE_EDITORIAL } from '@/lib/motion';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
        className={`fixed top-0 left-0 w-full z-[100] px-4 py-4 sm:px-6 sm:py-5 lg:px-20 flex items-center justify-between pointer-events-auto transition-colors duration-300 ${
          scrolled ? 'bg-[#EFF0EC]/90 backdrop-blur-md shadow-xs' : 'bg-transparent'
        }`}
      >
        <Link
          href="/"
          aria-label="Sunny Software Inc. home"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#242424] rounded"
        >
          <SunnyLogo
            surface="light"
            width={120}
            height={40}
            priority
            className="w-[92px] sm:w-[120px] h-auto"
          />
        </Link>

        <div className="flex items-center gap-2 sm:gap-4 font-gilroy shrink-0">
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isMenuOpen}
            className="flex items-center gap-2 px-2.5 sm:px-4 py-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#242424] rounded-full"
          >
            <span className="text-sm font-black tracking-widest text-black hidden md:block">
              Menu
            </span>
            <Menu size={18} className="text-black" aria-hidden="true" />
          </motion.button>

          <Link
            href="/#contact"
            className="group flex items-center gap-2 sm:gap-3 pl-2 sm:pl-4 md:pl-6 pr-1 sm:pr-2 py-2 rounded-full cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#242424]"
          >
            <span className="text-xs sm:text-sm font-black tracking-widest text-black">
              Let’s Talk
            </span>
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border border-gray-900 group-hover:rotate-45 transition-transform">
              <ArrowDownRight size={18} className="text-black" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMenuOpen && <MenuOverlay onClose={() => setIsMenuOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
