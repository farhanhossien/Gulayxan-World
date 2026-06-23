'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import { audioManager } from '@/lib/audio';

// Sections
import IntroSection from '@/components/sections/IntroSection';
import HeroSection from '@/components/sections/HeroSection';
import DestinationsSection from '@/components/sections/DestinationsSection';
import InterlakenSection from '@/components/sections/InterlakenSection';
import LibrarySection from '@/components/sections/LibrarySection';
import HeritageSection from '@/components/sections/HeritageSection';
import ConstellationSection from '@/components/sections/ConstellationSection';
import LettersSection from '@/components/sections/LettersSection';
import OutroSection from '@/components/sections/OutroSection';

// UI Layout Elements
import LanguageToggle from '@/components/ui/LanguageToggle';
import AudioToggle from '@/components/ui/AudioToggle';
import SectionNav from '@/components/ui/SectionNav';

const SECTION_IDS = [
  'intro',
  'universe',
  'map',
  'interlaken',
  'library',
  'heritage',
  'stars',
  'letters',
  'outro'
];

export default function GulayxanWorldPage() {
  const [introCompleted, setIntroCompleted] = useState(false);
  const [activeSection, setActiveSection] = useState(1); // Default to Hero
  const [showHeader, setShowHeader] = useState(true);
  const lastScrollY = useRef(0);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    if (!introCompleted) return;

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
      smoothWheel: true,
      wheelMultiplier: 1.15
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Initial audio trigger for Hero Section
    audioManager.handleSectionChange(1);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [introCompleted]);

  // Hide header on scroll down, show on scroll up
  useEffect(() => {
    if (!introCompleted) return;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        setShowHeader(false); // scrolling down
      } else {
        setShowHeader(true); // scrolling up
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [introCompleted]);

  // Intersection Observer to trace scroll positions and crossfade audio layers
  useEffect(() => {
    if (!introCompleted) return;

    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id, index) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(index);
            audioManager.handleSectionChange(index);
          }
        },
        {
          threshold: 0.25, // trigger when 25% of section covers viewport
          rootMargin: '0px'
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [introCompleted]);

  // Smooth scroll helper
  const handleScrollToSection = (index: number) => {
    const id = SECTION_IDS[index];
    const target = document.getElementById(id);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target);
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleIntroComplete = () => {
    setIntroCompleted(true);
  };

  return (
    <main className="w-full relative min-h-screen">
      {/* Cinematic Intro overlay (unmounts after clicking Enter) */}
      <AnimatePresence>
        {!introCompleted && (
          <IntroSection onEnter={handleIntroComplete} />
        )}
      </AnimatePresence>

      {/* Global Minimal Glass Header */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={
          introCompleted && showHeader
            ? { y: 0, opacity: 1 }
            : introCompleted && !showHeader
            ? { y: -80, opacity: 0 }
            : { y: -80, opacity: 0 }
        }
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        className="fixed top-0 left-0 right-0 h-16 sm:h-20 bg-midnight/35 backdrop-blur-md border-b border-gold/10 flex justify-between items-center px-6 sm:px-12 z-40"
      >
        {/* Left: G Monogram logo */}
        <div
          onClick={() => handleScrollToSection(1)}
          className="w-10 h-10 rounded-full border border-gold/45 flex items-center justify-center cursor-pointer hover:bg-gold/10 hover:border-gold hover:shadow-[0_0_15px_rgba(245,158,11,0.25)] transition-all duration-300 group"
        >
          <span className="font-playfair italic text-gold text-lg select-none group-hover:scale-105 transition-transform duration-300">
            G
          </span>
        </div>

        {/* Right: Pill toggles */}
        <div className="flex items-center gap-3.5">
          <LanguageToggle />
          <AudioToggle />
        </div>
      </motion.header>

      {/* Main sections container */}
      {introCompleted && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Section 2: Universe (Hero) */}
          <div id="universe" className="w-full">
            <HeroSection onScrollToSection={handleScrollToSection} />
          </div>

          {/* Section 3: Dream Map */}
          <div id="map" className="w-full">
            <DestinationsSection onScrollToSection={handleScrollToSection} />
          </div>

          {/* Section 4: Interlaken */}
          <div id="interlaken" className="w-full">
            <InterlakenSection />
          </div>

          {/* Section 5: Library */}
          <div id="library" className="w-full">
            <LibrarySection />
          </div>

          {/* Section 6: Heritage */}
          <div id="heritage" className="w-full">
            <HeritageSection />
          </div>

          {/* Section 7: Constellation */}
          <div id="stars" className="w-full">
            <ConstellationSection />
          </div>

          {/* Section 8: Letters */}
          <div id="letters" className="w-full">
            <LettersSection />
          </div>

          {/* Section 9: Outro */}
          <div id="outro" className="w-full">
            <OutroSection />
          </div>

          {/* Navigation indicators */}
          <SectionNav
            activeSection={activeSection}
            scrollToSection={handleScrollToSection}
            visible={introCompleted && activeSection < 8} // hide nav dots on outro section
          />
        </motion.div>
      )}
    </main>
  );
}
