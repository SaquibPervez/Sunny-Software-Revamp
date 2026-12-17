'use client';

import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { IntroLoader } from '@/components/layout/IntroLoader';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AboutHero } from '@/components/about/AboutHero';
import { AboutStory } from '@/components/about/AboutStory';
import { AboutStats } from '@/components/about/AboutStats';
import { PillarsMarquee } from '@/components/about/PillarsMarquee';
import { AboutValues } from '@/components/about/AboutValues';
import { AboutApproach } from '@/components/about/AboutApproach';
import { AboutCTA } from '@/components/about/AboutCTA';

export function AboutExperience() {
  const [loading, setLoading] = useState(true);

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <IntroLoader key="loader" onComplete={() => setLoading(false)} />
      ) : (
        <div key="site">
          <Header />
          <main id="main-content" className="bg-[#EFF0EC]">
            <AboutHero />
            <AboutStory />
            <AboutStats />
            <PillarsMarquee />
            <AboutValues />
            <AboutApproach />
            <AboutCTA />
          </main>
          <Footer />
        </div>
      )}
    </AnimatePresence>
  );
}
