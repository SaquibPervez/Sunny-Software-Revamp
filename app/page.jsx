'use client'
import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import HeroSection from './component/HeroSection';
import ProfessionalLoader from './component/Loader';
import Header from './component/Header';
import VideoBanner from './component/BannerVideo';
import BrandSection from './component/BrandSection';
import ExpertiseRotation from './component/ExpertiseRotation';
import MarqueeBrands from './component/MarqueBrands';
import { ProjectShowcase } from './component/CoreCapabilities';
import Projects from './component/Projects';
import ClientFeedback from './component/ClientFeedback';
import ContactForm from './component/ContactForm';
import CTA from './component/CTA';
import Footer from './component/Footer';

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
            <MarqueeBrands />
            <ProjectShowcase />
            <Projects />
            <ClientFeedback />
            <ContactForm />
            <CTA />
            <Footer />
          </>
        )}
      </AnimatePresence>

    </main>
  );
}