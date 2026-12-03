'use client';

import { useState } from 'react';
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

export function HomeExperience() {
  const [loading, setLoading] = useState(true);

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <IntroLoader key="loader" onComplete={() => setLoading(false)} />
      ) : (
        <div key="site">
          <Header />
          <main id="main-content">
            <HeroSection />
            <VideoBanner />
            <BrandSection />
            <ExpertiseRotation />
            <MarqueeBrands />
            <CoreCapabilities />
            <Projects />
            <ClientFeedback />
            <ContactForm />
            <CTA />
          </main>
          <Footer />
        </div>
      )}
    </AnimatePresence>
  );
}
