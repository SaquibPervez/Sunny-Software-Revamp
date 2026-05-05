'use client'
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, ArrowDownRight } from 'lucide-react';
import Image from 'next/image';
import MenuOverlay from './Menu';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 w-full z-[100] px-6 py-6 lg:px-20 flex items-center justify-between pointer-events-auto"
      >
        <div className="flex items-center">
          <Image src="/logo.svg" alt="Logo" width={120} height={120} className="object-contain" />
        </div>

        <div className="flex items-center gap-4 font-gilroy">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMenuOpen(true)}
            className="flex items-center gap-2 px-4 py-2 cursor-pointer"
          >
            <span className="text-sm font-black tracking-widest text-black hidden md:block">Menu</span>
            <Menu size={18} className="text-black" />
          </motion.button>

          <button className="group flex items-center gap-3 pl-6 pr-2 py-2 rounded-full cursor-pointer">
            <span className="text-sm font-black tracking-widest text-black">Let's Talk</span>
            <div className="w-8 h-8 rounded-full flex items-center justify-center border border-gray-900 group-hover:rotate-45 transition-transform">
              <ArrowDownRight size={20} className='text-black' />
            </div>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMenuOpen && <MenuOverlay onClose={() => setIsMenuOpen(false)} />}
      </AnimatePresence>
    </>
  );
};

export default Header;