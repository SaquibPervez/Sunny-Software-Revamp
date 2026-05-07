'use client'
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MoveUpRight } from 'lucide-react';
import Image from 'next/image';

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const containerRef = useRef(null);

    // Target the scroll progress of the footer specifically
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end end"]
    });

    return (
        <footer
            ref={containerRef}
            className="relative h-auto font-gilroy"
            /* Apply the gradient to the footer container */
            style={{
                background: 'linear-gradient(360deg, #1B263B 0%, #EFF0EC 70%, #EFF0EC 100%)'
            }}
        >
            {/* 1. THE FRONT MASK (Z-INDEX 20)
                - This is the "curtain" that hides the logo.
                - 'bg-inherit' ensures it matches the parent's gradient.
                - z-20 keeps it in front.
            */}
            <div className="relative z-20 bg-inherit pt-20 pb-20">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-12 gap-10 border-b border-black/10 pb-34">
                        {/* LEFT SECTION */}
                        <div className="col-span-12 lg:col-span-6 space-y-8">
                            <motion.div whileHover="hover" className="relative flex items-center cursor-pointer group w-fit">
                                <h2 className="text-3xl md:text-4xl font-normal text-black font-quantify tracking-wider">
                                    hello@webnappagency.com
                                </h2>
                                <div className="absolute -right-12 top-1/2 -translate-y-1/2 flex items-center justify-center">
                                    <motion.button
                                        whileTap={{ scale: 0.95 }}
                                        className="w-14 h-14 md:w-18 md:h-18 rounded-full border border-black flex items-center justify-center cursor-pointer hover:rotate-45 transition-all duration-300"
                                    >
                                        <MoveUpRight size={30} className="text-black" />
                                    </motion.button>
                                </div>
                            </motion.div>

                            <div className="space-y-4">
                                <div className="flex gap-6 text-sm text-black uppercase tracking-widest font-bold">
                                    <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                                    <span className="opacity-20">—</span>
                                    <a href="#" className="hover:text-white transition-colors">Term of Service</a>
                                </div>
                                <p className="text-black text-sm font-medium">
                                    © {currentYear} WebNAppAgency — All rights reserved.
                                </p>
                            </div>
                        </div>

                        {/* RIGHT SECTION */}
                        <div className="col-span-12 lg:col-span-6 grid grid-cols-2 md:grid-cols-3 text-right">
                            <FooterLinkGroup links={["The Agency", "Core Capabilities", "Signature Works", "Price Plan"]} />
                            <FooterLinkGroup links={["Careers", "Contact"]} />
                            <FooterLinkGroup links={["Facebook", "Instagram", "LinkedIn", "X (Twitter)"]} />
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. THE REVEAL LAYER (Z-INDEX 0)
                - 'sticky bottom-0' pins it to the bottom viewport.
                - 'z-0' keeps it BEHIND the content div above.
            */}
            <div className="sticky bottom-0 left-0 w-full h-[300px] md:h-[450px] overflow-hidden pointer-events-none z-0">
                <motion.div
                    style={{
                        // Reveal logic: Fade in and slide slightly as we scroll down
                        opacity: useTransform(scrollYProgress, [0.8, 1], [0, 1]),
                        y: useTransform(scrollYProgress, [0.9, 1], [50, 0]),
                    }}
                    className="flex justify-center h-full items-end"
                >
                    <div className="relative w-[120%] md:w-full h-full flex justify-center items-end">
                        <Image
                            src="/logo-white.svg"
                            alt="WebNApp Logo"
                            width={1400}
                            height={600}
                            className="object-contain object-bottom translate-y-[40%] "
                            priority
                        />
                    </div>
                </motion.div>
            </div>
        </footer>
    );
};

const FooterLinkGroup = ({ links }) => (
    <ul className="space-y-4">
        {links.map((link) => (
            <li key={link}>
                <a href="#" className="text-black hover:text-white text-lg font-semibold transition-all duration-300 block hover:translate-x-1">
                    {link}
                </a>
            </li>
        ))}
    </ul>
);

export default Footer;