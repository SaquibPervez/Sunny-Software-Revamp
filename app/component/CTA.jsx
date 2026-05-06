'use client'
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MoveUpRight } from 'lucide-react';

const CTA = () => {
    // Animation variants for staggered text entry
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
        },
    };

    return (
        <section className="min-h-[75vh] bg-[#f3f4f1] flex flex-col items-center justify-center px-6 text-center font-gilroy">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="max-w-4xl space-y-6"
            >
                {/* MAIN HEADLINE */}
                <motion.h1
                    variants={itemVariants}
                    className="text-5xl md:text-7xl font-normal text-[#415A77] font-quantify tracking-wider leading-22"
                >
                    Great Ideas Deserve <br />
                    Exceptional Execution
                </motion.h1>

                {/* SUB-TEXT */}
                <motion.p
                    variants={itemVariants}
                    className="text-[#292929] text-lg md:text-xl font-semibold max-w-lg mx-auto leading-relaxed"
                >
                    let's turn yours into a powerful <br /> digital experience.
                </motion.p>

                {/* CTA BUTTON: Shake Hands */}
                <motion.div
                    variants={itemVariants}
                    className="pt-6 flex justify-center"
                >
                    <motion.button
                        whileHover="hover"
                        initial="initial"
                        className="flex items-center gap-4 group cursor-pointer"
                    >
                        <span className="text-lg font-semibold tracking-wide text-[#292929] group-hover:text-[#778DA9] transition-colors duration-300 font-gilroy">
                            Shake Hands
                        </span>

                        <div className="relative w-12 h-12 rounded-full bg-[#292929] flex items-center justify-center overflow-hidden">
                            {/* Background Fill Animation */}
                            <motion.div
                                variants={{
                                    hover: { y: 0 }
                                }}
                                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                className="absolute inset-0 bg-[#292929]"
                            />

                            {/* Arrow Icon with Motion */}
                            <motion.div
                                variants={{
                                    initial: { rotate: 0, x: 0, y: 0 },
                                    hover: { rotate: 45, x: 2, y: -2 }
                                }}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                                className="relative z-10 text-white"
                            >
                                <MoveUpRight
                                    size={22}
                                    strokeWidth={2.5}
                                />
                            </motion.div>
                        </div>
                    </motion.button>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default CTA;