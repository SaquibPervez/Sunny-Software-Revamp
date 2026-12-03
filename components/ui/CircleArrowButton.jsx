'use client';

import { motion } from 'framer-motion';
import { ArrowDownLeft, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { EASE_EDITORIAL } from '@/lib/motion';
import { cn } from '@/lib/cn';

const ICONS = {
  'down-right': ArrowDownRight,
  'down-left': ArrowDownLeft,
  'up-right': ArrowUpRight,
};

const TONES = {
  dark: 'border-[#292929] text-[#292929] hover:bg-[#292929] hover:text-white focus-visible:ring-[#292929]',
  light:
    'border-white text-white hover:bg-white hover:text-[#292929] focus-visible:ring-white',
  subtle:
    'border-black/80 text-black hover:bg-black hover:text-white focus-visible:ring-black',
};

const SIZES = {
  sm: { box: 'w-12 h-12', icon: 22 },
  md: { box: 'w-16 h-16 md:w-20 md:h-20', icon: 34 },
  lg: { box: 'w-20 h-20 md:w-24 md:h-24', icon: 44 },
};

/**
 * Shared circular directional CTA button supporting both action buttons and links.
 */
export function CircleArrowButton({
  href,
  external = false,
  onClick,
  type = 'button',
  direction = 'down-right',
  tone = 'dark',
  size = 'md',
  label,
  disabled = false,
  className,
}) {
  const Icon = ICONS[direction] || ArrowDownRight;
  const sizeSpec = SIZES[size] || SIZES.md;
  const classes = cn(
    'inline-flex items-center justify-center rounded-full border-2 cursor-pointer transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
    sizeSpec.box,
    TONES[tone] || TONES.dark,
    className,
  );

  const motionProps = {
    whileHover: disabled ? undefined : { scale: 1.07, rotate: -8 },
    whileTap: disabled ? undefined : { scale: 0.95 },
    transition: { duration: 0.35, ease: EASE_EDITORIAL },
  };

  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        aria-label={label}
        className={classes}
        {...motionProps}
      >
        <Icon size={sizeSpec.icon} strokeWidth={1.5} aria-hidden="true" />
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={classes}
      {...motionProps}
    >
      <Icon size={sizeSpec.icon} strokeWidth={1.5} aria-hidden="true" />
    </motion.button>
  );
}
