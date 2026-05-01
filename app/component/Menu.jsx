'use client'
import React from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import Image from 'next/image';
import { GoArrowDownLeft } from "react-icons/go";

const MenuOverlay = ({ onClose }) => {
    const menuItems = ["The Agency", "Signature Works", "Core Capabilities"];

    // HEAVY BOUNCE CONFIGURATION
    const slideVariants = {
        hidden: { x: "100%" },
        visible: {
            x: 0,
            transition: {
                type: "spring",
                // Lower stiffness (under 100) makes it move slower
                stiffness: 40,
                // Lower damping (under 15) creates the noticeable bounce at the end
                damping: 12,
                mass: 0.8,
                restDelta: 0.001
            }
        },
        exit: {
            x: "100%",
            transition: {
                ease: "easeInOut",
                duration: 0.6
            }
        }
    };

    return (
        <motion.div
            variants={slideVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[200] bg-[#292929] text-white flex flex-col lg:px-18"
        >
            <div className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-2 items-start pt-20">
                <div className="hidden lg:flex flex-col gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6, duration: 1 }}
                        className="relative h-[58vh] "
                    >
                        <img
                            src="/menu.png"
                            alt="Feature"
                            className="w-full h-full object-cover rounded-2xl"
                        />
                        {/* Subtle gradient remains inside the image for depth */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#292929]/40 to-transparent pointer-events-none" /
                        >

                           <motion.button
  onClick={onClose}
  initial={{ opacity: 0, scale: 0.6, y: 20 }}
  animate={{ opacity: 1, scale: 1, y: 0 }}
  whileHover={{ scale: 1.1, rotate: -10 }}
  whileTap={{ scale: 0.95 }}
  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
  className="cursor-pointer w-26 h-26 absolute -bottom-10 -right-17 rounded-full flex items-center justify-center border border-white"
>
  <GoArrowDownLeft size={60} className="text-white" />
</motion.button>
                    </motion.div>

                    {/* Paragraph now outside and below the image */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 0.8 }}
                        className="flex justify-end items-end" // Added slight padding to align with the image curve
                    >
                        <p className="mt-8 text-md text-white font-semibold leading-relaxed tracking-widest font-gilroy">
                            High-performing websites and <br /> apps built to attract, engage, <br /> and convert.
                        </p>
                    </motion.div>
                </div>


                {/* RIGHT SIDE: Navigation Headings */}
                <nav className="flex flex-col gap-4 items-end text-right">
                    {menuItems.map((item, i) => (
                        <motion.div
                            key={item}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: 0.8 + (i * 0.1),
                                duration: 0.8,
                                ease: [0.16, 1, 0.3, 1] // Figma smooth ease
                            }}
                            className="group cursor-pointer "
                        >
                            <h2 className="text-6xl lg:text-[4.8rem] font-normal tracking-wider group-hover:italic font-quantify">
                                {item}
                            </h2>
                        </motion.div>
                    ))}
                </nav>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                transition={{ delay: 1.2 }}
            >
                <Image
                    src="/logo.svg"
                    alt="Logo"
                    width={230}
                    height={230}
                    className="absolute bottom-0 left-0 brightness-0 invert object-contain hover:opacity-100 transition-opacity duration-500"
                />
            </motion.div>
        </motion.div>
    );
};

export default MenuOverlay;