'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { IntroLoader } from '@/components/layout/IntroLoader';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { VideoBanner } from '@/components/sections/VideoBanner';
import { BrandSection } from '@/components/sections/BrandSection';
import { ExpertiseRotation } from '@/components/sections/ExpertiseRotation';
import { MarqueeBrands } from '@/components/sections/MarqueeBrands';
import { CoreCapabilities } from '@/components/sections/CoreCapabilities';
import { Projects } from '@/components/sections/Projects';
import { ClientFeedback } from '@/components/sections/ClientFeedback';
import { ContactForm } from '@/components/sections/ContactForm';
import { CTA } from '@/components/sections/CTA';
import { RollingSection } from '@/components/motion/RollingSection';

export function HomeExperience() {
  const [loading, setLoading] = useState(true);
  const [loaderGone, setLoaderGone] = useState(false);

  // Keep the scrollbar hidden for the loader's whole life (progress phase
  // + its roll-up exit), then restore normal scrolling.
  useEffect(() => {
    if (loaderGone) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [loaderGone]);

  return (
    <AnimatePresence onExitComplete={() => setLoaderGone(true)}>
      {loading ? (
        <IntroLoader key="loader" onComplete={() => setLoading(false)} />
      ) : (
        <div key="site">
          <Header />
          <main id="main-content">
            <HeroSection />
            <RollingSection>
              <VideoBanner />
            </RollingSection>
            <RollingSection>
              <BrandSection />
            </RollingSection>
            <RollingSection>
              <ExpertiseRotation />
            </RollingSection>
            <RollingSection>
              <MarqueeBrands />
            </RollingSection>
            <RollingSection>
              <CoreCapabilities />
            </RollingSection>
            <RollingSection>
              <Projects />
            </RollingSection>
            <RollingSection>
              <ClientFeedback />
            </RollingSection>
            <RollingSection>
              <ContactForm />
            </RollingSection>
            <RollingSection>
              <CTA />
            </RollingSection>
          </main>
          <Footer />
        </div>
      )}
    </AnimatePresence>
  );
}
