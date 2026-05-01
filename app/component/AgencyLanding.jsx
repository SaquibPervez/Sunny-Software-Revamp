// "use client";
// import { useState, useEffect } from "react";

// const LEFT_IMAGE =
//   "/loader/image2.png";

// const RIGHT_IMAGE =
//   "/loader/image1.png";

// export default function AgencyLanding() {
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     const timer = setTimeout(() => setIsLoading(false), 3000);
//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <div className="relative h-screen w-full overflow-hidden bg-[#070707]">

//       {/* IMAGES */}
//       {isLoading && (
//         <>
//           {/* LEFT IMAGE */}
//           <div className="absolute left-[-5vw] top-78 -translate-y-1/3 z-10">
//             <div className="w-full max-w-[900px] h-full rounded-r-2xl overflow-hidden rotate-[-8deg]">
//               <img
//                 src={LEFT_IMAGE}
//                 className="w-full h-full object-cover"
//                 alt=""
//               />
//             </div>
//           </div>

//           {/* RIGHT IMAGE */}
//           <div className="absolute right-[-4vw] top-75 -translate-y-1/2">
//             <div className="w-full max-w-[900px] h-full overflow-hidden rotate-[4deg]">
//               <img
//                 src={RIGHT_IMAGE}
//                 className="w-full h-full object-cover"
//                 alt=""
//               />
//             </div>
//           </div>
//         </>
//       )}

//       {/* MAIN CONTENT */}
//       {!isLoading && (
//         <div className="h-screen w-full flex items-center justify-center">
//           <h1 className="text-white text-[12vw] font-black tracking-tighter italic leading-none">
//             STUDIO<span className="text-zinc-700">FORM</span>
//           </h1>
//         </div>
//       )}
//     </div>
//   );
// }




// "use client";
// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// const LEFT_IMAGES = ["/loader/left/image1.png", "/loader/left/image2.png", "/loader/left/image3.png"];
// const RIGHT_IMAGES = ["/loader/right/image1.png", "/loader/right/image2.png", "/loader/right/image3.png"];

// export default function AgencyLanding() {
//   const [isLoading, setIsLoading] = useState(true);
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     const timer = setTimeout(() => setIsLoading(false), 7000);
//     return () => clearTimeout(timer);
//   }, []);

//   useEffect(() => {
//     if (isLoading) {
//       const interval = setInterval(() => {
//         setIndex((prev) => (prev + 1) % LEFT_IMAGES.length);
//       }, 1000); // 2.5 seconds stay time
//       return () => clearInterval(interval);
//     }
//   }, [isLoading]);

//   const slideOverVariants = {
//     initial: (side) => ({
//       // Nayi image border ke bahar se start hogi
//       x: side === "left" ? "-100%" : "100%",
//       opacity: 0,
//     }),
//     animate: {
//       x: 0,
//       opacity: 1,
//       transition: {
//         duration: 0.6,
//         ease: [0.16, 1, 0.3, 1], // Smooth premium ease
//       },
//     },
//     exit: {
//       // Purani image wahin khari rahegi, bas halki si fade hogi
//       opacity: 0,
//       transition: { duration: 1 }
//     },
//   };

//   return (
//     <div className="relative h-screen w-full overflow-hidden bg-[#070707]">
//       <AnimatePresence>
//         {isLoading && (
//           <motion.div 
//             key="loader-wrapper"
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 z-50"
//           >
//             {/* LEFT IMAGE STACK */}
//             <div className="absolute left-[-5vw] top-[50%] -translate-y-1/2 z-20">
//               <div className="relative w-[45vw] max-w-[850px] aspect-video rotate-[-8deg] shadow-2xl">
//                 {/* mode="wait" nahi use karenge taake purani image niche nazar aaye */}
//                 <AnimatePresence initial={false} custom="left">
//                   <motion.div
//                     key={`left-${index}`}
//                     custom="left"
//                     variants={slideOverVariants}
//                     initial="initial"
//                     animate="animate"
//                     exit="exit"
//                     className="absolute inset-0 rounded-r-2xl overflow-hidden border-r border-white/10 shadow-2xl"
//                     style={{ zIndex: index }} // Index badhne se nayi image hamesha upar aayegi
//                   >
//                     <img src={LEFT_IMAGES[index]} className="w-full h-full object-cover" alt="" />
//                   </motion.div>
//                 </AnimatePresence>
//               </div>
//             </div>

//             {/* RIGHT IMAGE STACK */}
//             <div className="absolute right-[-4vw] top-[50%] -translate-y-1/2 z-10">
//               <div className="relative w-[45vw] max-w-[850px] aspect-video rotate-[4deg] shadow-2xl">
//                 <AnimatePresence initial={false} custom="right">
//                   <motion.div
//                     key={`right-${index}`}
//                     custom="right"
//                     variants={slideOverVariants}
//                     initial="initial"
//                     animate="animate"
//                     exit="exit"
//                     className="absolute inset-0 overflow-hidden border-l border-white/10 shadow-2xl"
//                     style={{ zIndex: index }}
//                   >
//                     <img src={RIGHT_IMAGES[index]} className="w-full h-full object-cover" alt="" />
//                   </motion.div>
//                 </AnimatePresence>
//               </div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* REVEAL CONTENT */}
//       {!isLoading && (
//         <motion.div 
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="h-screen w-full flex items-center justify-center bg-[#070707]"
//         >
//           <h1 className="text-white text-[12vw] font-black tracking-tighter italic leading-none uppercase">
//             Studio<span className="text-zinc-700">Form</span>
//           </h1>
//         </motion.div>
//       )}
//     </div>
//   );
// }


