'use client'
import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { X } from 'lucide-react';
import Image from 'next/image';
import { GoArrowDownLeft } from "react-icons/go";

const MenuOverlay = ({ onClose }) => {
   const menuItems = [
  { label: "The Agency", id: "agency" },
  { label: "Core Capabilities", id: "capabilities" },
  { label: "Signature Works", id: "works" }
];

    // --- 3D TILT LOGIC ---
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    // Transform position to rotation (-7 to 7 degrees for a professional feel)
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const xPct = (e.clientX - rect.left) / rect.width - 0.5;
        const yPct = (e.clientY - rect.top) / rect.height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };
    // ----------------------
const handleNavigation = (id) => {
  onClose(); 

  setTimeout(() => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }, 200); // wait for menu animation
};
    const slideVariants = {
        hidden: { x: "100%" },
        visible: {
            x: 0,
            transition: {
                type: "spring",
                stiffness: 40,
                damping: 12,
                mass: 0.8,
            }
        },
        exit: {
            x: "100%",
            transition: { ease: "easeInOut", duration: 0.6 }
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

                {/* LEFT SIDE: Image with Tilt */}
                <div className="hidden lg:flex flex-col gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6, duration: 1 }}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        style={{
                            rotateX,
                            rotateY,
                            transformStyle: "preserve-3d",
                        }}
                        className="relative h-[58vh] perspective-1000"
                    >
                        <motion.img
                            src="/menu.png"
                            alt="Feature"
                            style={{ transform: "translateZ(30px)" }}
                            className="w-full h-full object-cover rounded-2xl shadow-2xl z-0"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#292929]/40 to-transparent pointer-events-none rounded-2xl" />

                    </motion.div>
                    <div className="relative">
                        <motion.button
                            onClick={onClose}
                            initial={{ opacity: 0, scale: 0.6, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            whileHover={{ scale: 1.1, rotate: -10 }}
                            whileTap={{ scale: 0.95 }}
                            style={{ transform: "translateZ(80px)" }}
                            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            className="absolute cursor-pointer w-26 h-26 -bottom-6 -right-16 rounded-full flex items-center justify-center border-2 border-white bg-[#292929]/40 z-20"
                        >
                            <GoArrowDownLeft size={60} className="text-white" />
                        </motion.button>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 0.8 }}
                        className="flex justify-end items-end"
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
                            key={item.id}
                            onClick={() => handleNavigation(item.id)}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: 0.8 + (i * 0.1),
                                duration: 0.8,
                                ease: [0.16, 1, 0.3, 1]
                            }}
                            className="group cursor-pointer"
                        >
                            <h2 className="text-6xl lg:text-[4.8rem] font-normal tracking-wider group-hover:italic font-quantify">
                              {item.label}
                            </h2>
                        </motion.div>
                    ))}
                </nav>
            </div>

            {/* Logo Section */}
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