// import Image from 'next/image'
// import React from 'react'

// function ImagesLoader() {
//   return (
//     <section>
//         <div className="relative w-full h-screen flex items-between justify-center overflow-hidden">
//             <div className="absolute -left-18 top-40 transform z-10">
//                 <Image
//                     src="/loader/left/image1.png"
//                     alt="Loading Logo"
//                     width={880}
//                     height={500}
//                     className="object-contain rotate-[-8deg]"
//                 />
//             </div>

//               <div className="absolute -right-12 top-75 transform -translate-y-1/2">
//                 <Image
//                     src="/loader/right/image1.png"
//                     alt="Loading Logo"
//                     width={900}
//                     height={500}
//                     className="object-contain rotate-[3.5deg]"
//                 />
//             </div>
//         </div>
//     </section>
//   )
// }

// export default ImagesLoader



'use client'

import Image from 'next/image'
import React from 'react'
import { motion } from 'framer-motion'

function ImagesLoader({ onComplete }) {
    return (
        <section>
            <div className="bg-[#292929] relative w-full h-screen flex items-between justify-center overflow-hidden">

                {/* LEFT IMAGE 1 */}
                <motion.div
                    initial={{ x: -300, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                        duration: 0.9,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute -left-18 top-40 z-40"
                >
                    <Image
                        src="/loader/left/image3.png"
                        alt="Loading Logo"
                        width={880}
                        height={500}
                        className="object-contain rotate-[-6deg]"
                    />
                </motion.div>

                {/* LEFT IMAGE 2 */}
                <motion.div
                    initial={{ x: -400, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                        duration: 0.5,
                        delay: 0.3,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute -left-18 top-40 z-50"
                >
                    <Image
                        src="/loader/left/image2.png"
                        alt="Loading Logo"
                        width={880}
                        height={500}
                        className="object-contain rotate-[-6deg]"
                    />
                </motion.div>

                {/* LEFT IMAGE 3 */}
                <motion.div
                    initial={{ x: -400, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                        duration: 0.5,
                        delay: 0.6,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute -left-18 top-40 z-60"
                >
                    <Image
                        src="/loader/left/image1.png"
                        alt="Loading Logo"
                        width={880}
                        height={500}
                        className="object-contain rotate-[-6deg]"
                    />
                </motion.div>


                {/* RIGHT IMAGE 1 */}
                <motion.div
                    initial={{ x: 300, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                        duration: 0.9,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute -right-12 top-75 -translate-y-1/2 z-0"
                >
                    <Image
                        src="/loader/right/image2.png"
                        alt="Loading Logo"
                        width={900}
                        height={500}
                        className="object-contain rotate-[3.5deg]"
                    />
                </motion.div>

                {/* RIGHT IMAGE 2 */}
                <motion.div
                    initial={{ x: 400, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                        duration: 0.5,
                        delay: 0.3,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute -right-12 top-75 -translate-y-1/2 z-10"
                >
                    <Image
                        src="/loader/right/image3.png"
                        alt="Loading Logo"
                        width={900}
                        height={500}
                        className="object-contain rotate-[3.5deg]"
                    />
                </motion.div>

                {/* RIGHT IMAGE 3 */}
                <motion.div
                    initial={{ x: 500, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                        duration: 0.5,
                        delay: 0.6,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute -right-12 top-75 -translate-y-1/2 z-20"
                >
                    <Image
                        src="/loader/right/image1.png"
                        alt="Loading Logo"
                        width={900}
                        height={500}
                        className="object-contain rotate-[3.5deg]"
                    />
                </motion.div>

            </div>

            <motion.div className="absolute bottom-5 right-5 w-full max-w-lg h-1 bg-[#0D1B2A] rounded-full overflow-hidden z-50">
                <motion.div
                    className="h-full bg-[#EFF0EC] rounded-full"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.45, ease: "easeInOut" }}
                    onAnimationComplete={() => {
                        setTimeout(() => {
                            onComplete?.()
                        }, 150)
                    }}
                />
            </motion.div>
        </section>
    )
}

export default ImagesLoader