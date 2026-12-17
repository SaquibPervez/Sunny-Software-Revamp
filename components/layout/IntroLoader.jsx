
'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { homeCopy } from '@/data/home';
import { SunnyLogo } from '@/components/ui/SunnyLogo';
import { EASE_EDITORIAL, EASE_SMOOTH, ROLL_DURATION, ROLL_EASE } from '@/lib/motion';

const LEFT_CARDS = [
  { duration: 1.0, delay: 0, zIndex: 30 },
  { duration: 0.65, delay: 0.3, zIndex: 40 },
  { duration: 0.65, delay: 0.6, zIndex: 50 },
];

const RIGHT_CARDS = [
  { duration: 1.0, delay: 0, zIndex: 10 },
  { duration: 0.65, delay: 0.3, zIndex: 20 },
  { duration: 0.65, delay: 0.6, zIndex: 30 },
];

export function IntroLoader({ onComplete }) {
  const { leftImages, rightImages } = homeCopy.loader;
  const shouldReduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const completedRef = useRef(false);

  const totalDurationMs = shouldReduceMotion ? 350 : 1450;

  useEffect(() => {
    const start = performance.now();
    let frameId;
    let timeoutId;

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / totalDurationMs, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);

      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else if (!completedRef.current) {
        completedRef.current = true;
        timeoutId = setTimeout(() => {
          onComplete?.();
        }, shouldReduceMotion ? 80 : 180);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(timeoutId);
    };
  }, [onComplete, shouldReduceMotion, totalDurationMs]);

  return (
    <motion.section
      aria-label="Loading Sunny Software Inc."
      initial={{ opacity: 1 }}
      exit={
        shouldReduceMotion
          ? { opacity: 0, transition: { duration: 0.2, ease: 'easeOut' } }
          : {
              // Entire-screen roll: the dark sheet lifts off the top edge
              // in sync with the hero rolling up below it (see ROLL_EASE).
              y: '-100%',
              transition: { duration: ROLL_DURATION, ease: ROLL_EASE },
            }
      }
      className="fixed inset-0 z-[120] h-screen h-dvh w-full overflow-hidden bg-[#292929] select-none"
    >
      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(92,174,224,0.06),transparent_65%)]"
      />

      <div className="relative h-full w-full overflow-hidden">

        {/* LEFT IMAGE STACK */}
        {leftImages.map((img, i) => {
          const cfg = LEFT_CARDS[i];
          const isFinal = i === leftImages.length - 1;

          return (
            <motion.div
              key={img.src}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { x: '-105vw', opacity: 0 }
              }
              animate={{ x: 0, opacity: 1 }}
              exit={{
                // No fade: the image stays on the dark sheet and rolls
                // up out of the viewport with the whole screen.
                opacity: 1,
                transition: { duration: 0 },
              }}
              transition={{
                duration: shouldReduceMotion ? 0.2 : cfg.duration,
                delay: shouldReduceMotion ? 0 : cfg.delay,
                ease: EASE_SMOOTH,
              }}
              className="absolute left-0 top-[14dvh] sm:top-[15dvh] lg:top-[14dvh]"
              style={{ zIndex: cfg.zIndex }}
            >
              <motion.div
                layoutId={
                  isFinal && !shouldReduceMotion
                    ? 'hero-pill-left'
                    : undefined
                }
                transition={{
                  duration: 1.15,
                  ease: EASE_EDITORIAL,
                }}
                className="
                  relative
                  w-[86vw]
                  sm:w-[76vw]
                  md:w-[70vw]
                  lg:w-[min(62vw,1100px)]
                  min-[1920px]:w-[min(60vw,1450px)]
                  min-[2560px]:w-[min(58vw,1750px)]
                  min-[3840px]:w-[min(55vw,2200px)]
                  aspect-video
                  -translate-x-[8%]
                  -rotate-[6deg]
                  overflow-hidden
                  rounded-xl sm:rounded-2xl
                  border border-white/10
                "
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  priority
                  quality={90}
                  sizes="(max-width: 639px) 72vw, (max-width: 1023px) 62vw, (max-width: 1919px) 48vw, 45vw"
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
          );
        })}

        {/* RIGHT IMAGE STACK */}
        {rightImages.map((img, i) => {
          const cfg = RIGHT_CARDS[i];
          const isFinal = i === rightImages.length - 1;

          return (
            <motion.div
              key={img.src}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { x: '105vw', opacity: 0 }
              }
              animate={{ x: 0, opacity: 1 }}
              exit={{
                // No fade: the image stays on the dark sheet and rolls
                // up out of the viewport with the whole screen.
                opacity: 1,
                transition: { duration: 0 },
              }}
              transition={{
                duration: shouldReduceMotion ? 0.2 : cfg.duration,
                delay: shouldReduceMotion ? 0 : cfg.delay,
                ease: EASE_SMOOTH,
              }}
              className="absolute right-0 top-[48dvh] sm:top-[46dvh] lg:top-[36dvh] -translate-y-1/2"
              style={{ zIndex: cfg.zIndex }}
            >
              <motion.div
                layoutId={
                  isFinal && !shouldReduceMotion
                    ? 'hero-pill-right'
                    : undefined
                }
                transition={{
                  duration: 1.15,
                  ease: EASE_EDITORIAL,
                }}
                className="
                  relative
                  w-[86vw]
                  sm:w-[76vw]
                  md:w-[70vw]
                  lg:w-[min(56vw,980px)]
                  min-[1920px]:w-[min(54vw,1300px)]
                  min-[2560px]:w-[min(52vw,1600px)]
                  min-[3840px]:w-[min(50vw,2000px)]
                  aspect-video
                  translate-x-[6%] lg:translate-x-[2%]
                  rotate-[3.5deg]
                  overflow-hidden
                  rounded-xl sm:rounded-2xl
                  border border-white/10
                "
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  priority
                  quality={90}
                  sizes="(max-width: 639px) 72vw, (max-width: 1023px) 62vw, (max-width: 1919px) 48vw, 45vw"
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* BRAND & PROGRESS */}
      <div
        className="
          absolute inset-x-0 bottom-0 z-[110]
          px-5 sm:px-8 lg:px-14
          pb-[max(1.25rem,env(safe-area-inset-bottom))]
          pt-24 sm:pt-32
          bg-gradient-to-t from-[#292929] via-[#292929] to-transparent
          flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-6
        "
      >
        <div className="flex items-center justify-between sm:justify-start gap-4">
          <SunnyLogo
            surface="dark"
            width={120}
            height={40}
            priority
            className="w-[88px] sm:w-[112px] h-auto opacity-90"
          />

          <span className="sm:hidden font-gilroy text-xs font-semibold tracking-widest text-[#EFF0EC]/75 tabular-nums">
            {progress}%
          </span>
        </div>

        <div className="w-full sm:w-[min(42vw,420px)] flex flex-col gap-2">
          <div className="hidden sm:flex items-center justify-between font-gilroy text-xs font-semibold tracking-widest uppercase text-[#EFF0EC]/70">
            <span>Loading</span>
            <span className="tabular-nums text-[#EFF0EC]">{progress}%</span>
          </div>

          <div
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Page loading progress"
            className="h-1 w-full rounded-full bg-white/15 overflow-hidden"
          >
            <div
              className="h-full rounded-full bg-[#EFF0EC] transition-[width] duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
