'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MoveUpRight } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { SunnyLogo } from '@/components/ui/SunnyLogo';

function FooterLinkGroup({ links }) {
  return (
    <ul className="space-y-4">
      {links.map((link) => {
        const isExternal = link.href.startsWith('http');
        return (
          <li key={link.label}>
            {isExternal ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-black hover:text-[#415A77] text-lg font-semibold transition-all duration-300 block hover:translate-x-1"
              >
                {link.label}
              </a>
            ) : (
              <Link
                href={link.href}
                className="text-black hover:text-[#415A77] text-lg font-semibold transition-all duration-300 block hover:translate-x-1"
              >
                {link.label}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function Footer() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end'],
  });

  const opacity = useTransform(scrollYProgress, [0.7, 1], [0.2, 1]);
  const y = useTransform(scrollYProgress, [0.75, 1], [50, 0]);

  return (
    <footer
      ref={containerRef}
      className="relative h-auto font-gilroy bg-[#EFF0EC] overflow-x-clip"
    >
      {/* Front Curtain: solid #EFF0EC so links stay readable across all viewports */}
      <div className="relative z-20 bg-[#EFF0EC] px-5 sm:px-6 lg:px-20 pt-14 sm:pt-20 pb-12 sm:pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 sm:gap-10 border-b border-black/10 pb-14 sm:pb-24">
            {/* LEFT SECTION */}
            <div className="lg:col-span-6 space-y-6 sm:space-y-8">
              <div className="relative flex flex-wrap items-center gap-3 sm:gap-4 w-fit">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-xl sm:text-3xl md:text-4xl font-normal text-black font-primary tracking-wider break-all hover:text-[#415A77] transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
                <motion.a
                  href={`mailto:${siteConfig.contact.email}`}
                  aria-label="Email Sunny Software Inc."
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 sm:w-14 sm:h-14 md:w-18 md:h-18 rounded-full border border-black flex items-center justify-center cursor-pointer hover:rotate-45 transition-all duration-300"
                >
                  <MoveUpRight size={24} className="sm:w-[30px] sm:h-[30px] text-black" aria-hidden="true" />
                </motion.a>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap gap-x-3 gap-y-2 sm:gap-6 text-xs sm:text-sm text-black uppercase tracking-wider sm:tracking-widest font-bold">
                  {siteConfig.legalLinks.map((legal, idx) => (
                    <span key={legal.label} className="inline-flex items-center gap-3 sm:gap-6">
                      {idx > 0 && <span className="opacity-20" aria-hidden="true">—</span>}
                      <Link
                        href={legal.href}
                        className="hover:text-[#415A77] transition-colors"
                      >
                        {legal.label}
                      </Link>
                    </span>
                  ))}
                </div>
                <p className="text-black text-sm font-medium">
                  © 2026 {siteConfig.name} — All rights reserved.
                </p>
              </div>
            </div>

            {/* RIGHT SECTION */}
            <div className="lg:col-span-6 grid grid-cols-2 md:grid-cols-3 gap-8 lg:text-right">
              <FooterLinkGroup links={siteConfig.footerExploreLinks} />
              <FooterLinkGroup links={siteConfig.footerCompanyLinks} />
              <FooterLinkGroup links={siteConfig.socials} />
            </div>
          </div>
        </div>
      </div>

      {/* Reveal Layer matching original sticky bottom reveal */}
      <div
        className="sticky bottom-0 left-0 w-full h-[180px] sm:h-[260px] md:h-[380px] overflow-hidden pointer-events-none z-0"
        style={{
          background: 'linear-gradient(180deg, #EFF0EC 0%, #1B263B 45%, #0B0F19 100%)',
        }}
      >
        <motion.div
          style={{ opacity, y }}
          className="flex justify-center h-full items-center px-6"
        >
          <SunnyLogo
            surface="dark"
            width={920}
            height={280}
            className="w-[88vw] max-w-[920px] h-auto"
          />
        </motion.div>
      </div>
    </footer>
  );
}
