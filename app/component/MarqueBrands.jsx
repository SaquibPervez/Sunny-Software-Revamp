'use client'
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import Image from 'next/image';

const MarqueeBrands = () => {
    const containerRef = useRef(null);

    // 1. Track scroll progress
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const rotateRaw = useTransform(scrollYProgress, [0, 1], [-6, 3]);
    const rotate = useSpring(rotateRaw, { stiffness: 50, damping: 20 });
    const x1Raw = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
    const x1 = useSpring(x1Raw, { stiffness: 50, damping: 20 });
    const x2Raw = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
    const x2 = useSpring(x2Raw, { stiffness: 50, damping: 20 });
    // 3. Physics-based transforms for the BOTTOM band (Mirroring the top)
    const skew = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [1, 0, -1]), { stiffness: 50, damping: 20 });

    const logos = [
        "/client-logos/gifted.png",
        "/client-logos/metro.png",
        "/client-logos/mitte.png",
        "/client-logos/Miy.png",
        "/client-logos/oxen.png",
        "/client-logos/Roco.png",
        "/client-logos/prety.png",
    ];

    const stackLogos = [
        "/stack-logos/react.png",
        "/stack-logos/next.png",
        "/stack-logos/aws.png",
        "/stack-logos/python.png",
        "/stack-logos/post.png",
        "/stack-logos/framer.png",
        "/stack-logos/node.png",
        "/stack-logos/shopify.png",
        "/stack-logos/webflow.png",
        "/stack-logos/wix.png",
        '/stack-logos/wordpress.png',
    ];

    return (
        <section
            ref={containerRef}
            className="mt-20 overflow-hidden flex flex-col items-center justify-center gap-26 py-20"
        >
            {/* Top Marquee Band */}
            <div className="bg-[#D7DCDF] overflow-hidden py-3 rotate-[-4deg]">
                <motion.div
                   style={{ x: x1 }}
                    className="flex whitespace-nowrap items-center gap-20"
                >
                    {[...Array(4)].map((_, i) => (
                        <React.Fragment key={i}>
                            {logos.map((logo, index) => (
                                <div key={index} className="relative w-32 h-20 md:w-40 md:h-24 flex-shrink-0">
                                    <Image
                                        src={logo}
                                        alt="Brand"
                                        fill
                                        className="object-contain"
                                        priority={i === 0}
                                    />
                                </div>
                            ))}
                        </React.Fragment>
                    ))}
                </motion.div>
            </div>

            {/* Bottom Marquee Band (Animated Top-to-Down/Opposite) */}
            <div className="bg-[#D7DCDF] overflow-hidden mt-10 py-3 rotate-[5deg]">
                <motion.div
                    style={{ x: x2 }} // reverse direction
                    className="flex whitespace-nowrap items-center gap-20"
                >
                    {[...Array(4)].map((_, i) => (
                        <React.Fragment key={i}>
                            {stackLogos.map((logo, index) => (
                                <div key={index} className="relative w-32 h-20 md:w-40 md:h-24 flex-shrink-0">
                                    <Image
                                        src={logo}
                                        alt="Tech"
                                        fill
                                        className="object-contain"
                                        priority={i === 0}
                                    />
                                </div>
                            ))}
                        </React.Fragment>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default MarqueeBrands;