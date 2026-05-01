'use client'
import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import HeroSection from './component/HeroSection';
import ProfessionalLoader from './component/Loader';
import Header from './component/Header';
import VideoBanner from './component/BannerVideo';
import BrandSection from './component/BrandSection';
import ExpertiseRotation from './component/ExpertiseRotation';

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <main>
      <AnimatePresence mode="wait">
        {loading ? (
          <ProfessionalLoader 
            key="loader" 
            onComplete={() => setLoading(false)} 
          />
        ) : (
          <>
            <Header />
            <HeroSection key="hero" />
            <VideoBanner />
            <BrandSection />
            <ExpertiseRotation />
          </>
        )}
      </AnimatePresence>

    </main>
  );
}