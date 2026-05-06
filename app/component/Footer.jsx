'use client'
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MoveUpRight } from 'lucide-react';
import Image from 'next/image';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative h-auto bg-[#292929] px-6 md:px-20 font-gilroy">

            {/* 1. THE MASK/CONTENT LAYER */}
            <div className="relative z-10 bg-[#292929] pt-20 pb-20">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-12 gap-10 border-b border-white/10 pb-20">

                        {/* LEFT SECTION: CONTACT & LEGAL */}
                        <div className="col-span-12 lg:col-span-6 space-y-8">
                            <motion.div
                                whileHover="hover"
                                className="relative flex items-center cursor-pointer group w-fit"
                            >
                                <h2 className="text-3xl md:text-4xl font-normal text-white font-quantify tracking-wider">
                                    hello@webnappagency.com
                                </h2>
                                <div className="absolute -right-12 top-1/2 -translate-y-1/2 flex items-center justify-center">

                                    <motion.button
                                        initial={{ opacity: 0, scale: 0.6, y: 20 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        whileTap={{ scale: 0.95 }}
                                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                        className="w-14 h-14 md:w-18 md:h-18 rounded-full border border-white flex items-center justify-center cursor-pointer hover:rotate-45 transition-all duration-300"
                                    >
                                        <MoveUpRight size={30} className="text-white" />
                                    </motion.button>

                                </div>
                            </motion.div>

                            <div className="space-y-4">
                                <div className="flex gap-6 text-sm text-white/40 uppercase tracking-widest font-bold">
                                    <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                                    <span className="opacity-20">—</span>
                                    <a href="#" className="hover:text-white transition-colors">Term of Service</a>
                                </div>
                                <p className="text-white/30 text-sm font-medium">
                                    © {currentYear} WebNAppAgency — All rights reserved.
                                </p>
                            </div>
                        </div>

                        {/* RIGHT SECTION: LINKS */}
                        <div className="col-span-12 lg:col-span-6 grid grid-cols-2 md:grid-cols-3 text-right">
                            <FooterLinkGroup
                                links={["The Agency", "Core Capabilities", "Signature Works", "Price Plan"]}
                            />
                            <FooterLinkGroup
                                links={["Careers", "Contact"]}
                            />
                            <FooterLinkGroup
                                links={["Facebook", "Instagram", "LinkedIn", "X (Twitter)"]}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. THE REVEAL LAYER 
          Adjusted 'h' and 'translate' for a perfect crop.
      */}
            <div className="sticky bottom-0 left-0 w-full h-[250px] md:h-[440px] z-0 overflow-hidden pointer-events-none">
                <div className="flex justify-center h-full items-end">
                    <div className="relative w-[120%] md:w-full h-full flex justify-center items-end">
                        <Image
                            src="/logo-white.svg"
                            alt="WebNApp Logo"
                            width={1200}
                            height={500}
                            className="object-contain object-bottom translate-y-[45%] md:translate-y-[40%]  "
                            priority
                        />
                    </div>
                </div>
            </div>
        </footer>
    );
};

const FooterLinkGroup = ({ links }) => (
    <ul className="space-y-4">
        {links.map((link) => (
            <li key={link}>
                <a
                    href="#"
                    className="text-white/60 hover:text-white text-lg font-semibold transition-all duration-300 block hover:translate-x-1"
                >
                    {link}
                </a>
            </li>
        ))}
    </ul>
);

export default Footer;