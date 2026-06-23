'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { BookOpen, Compass, ChevronDown } from 'lucide-react';
import { useTranslations } from 'next-intl';
import GulayxanName from '../ui/GulayxanName';

interface HeroSectionProps {
  onScrollToSection: (index: number) => void;
}

export default function HeroSection({ onScrollToSection }: HeroSectionProps) {
  const t = useTranslations('Hero');
  const tCommon = useTranslations('Common');
  const [isMobile, setIsMobile] = useState(false);

  // Motion values for mouse-reactive parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Soft spring physics to smooth the mouse movements
  const springX = useSpring(mouseX, { stiffness: 50, damping: 15 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 15 });

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth >= 768) {
        // Map values between -30 and 30 pixels
        const x = (e.clientX / window.innerWidth - 0.5) * 60;
        const y = (e.clientY / window.innerHeight - 0.5) * 60;
        mouseX.set(x);
        mouseY.set(y);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <section className="relative w-full h-screen overflow-hidden flex flex-col justify-between items-center px-6 py-12 md:py-16 z-10 select-none">
      {/* ================= BACKGROUND PARALLAX LAYERS ================= */}
      
      {/* Layer 1: Mountain Silhouettes (Slowest) */}
      <motion.div
        style={{
          x: isMobile ? 0 : springX.get() * 0.2,
          y: isMobile ? 0 : springY.get() * 0.2
        }}
        className="absolute inset-0 w-full h-[110%] bottom-[-5%] left-0 right-0 pointer-events-none z-[-1] flex items-end justify-center"
      >
        <svg viewBox="0 0 1440 320" className="w-full h-1/2 min-h-[300px] text-midnight/90 fill-current opacity-60">
          <path d="M0,192L120,202.7C240,213,480,235,720,218.7C960,203,1200,149,1320,122.7L1440,96L1440,320L1320,320C1200,320,1000,320,800,320C600,320,400,320,200,320L80,320L0,320Z" />
        </svg>
      </motion.div>

      {/* Layer 2: Aurora Purple + Blue Beams */}
      <motion.div
        style={{
          x: isMobile ? 0 : springX.get() * -0.4,
          y: isMobile ? 0 : springY.get() * -0.4
        }}
        className="absolute inset-0 w-full h-full pointer-events-none z-[-2] opacity-40 mix-blend-screen"
      >
        <div className="absolute top-1/4 left-1/3 w-[300px] h-[300px] bg-gradient-to-tr from-aurora-purple/35 to-transparent rounded-full filter blur-[80px]" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-gradient-to-bl from-swiss-blue/35 to-transparent rounded-full filter blur-[100px]" />
      </motion.div>

      {/* Layer 3: Floating open book pages (gentle drift) */}
      {!isMobile && (
        <motion.div
          style={{
            x: springX.get() * 0.8,
            y: springY.get() * 0.8
          }}
          className="absolute inset-0 w-full h-full pointer-events-none z-[-1]"
        >
          {/* Animated paper page 1 */}
          <motion.div
            animate={{ y: [0, -15, 0], rotate: [2, -2, 2] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/4 left-[15%] w-16 h-20 bg-soft-white/10 border border-soft-white/15 rounded-sm shadow-md backdrop-blur-[1px] transform -rotate-12"
          />
          {/* Animated paper page 2 */}
          <motion.div
            animate={{ y: [0, -25, 0], rotate: [-4, 4, -4] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute bottom-1/4 right-[15%] w-20 h-24 bg-soft-white/5 border border-soft-white/10 rounded-sm shadow-md backdrop-blur-[1px] transform rotate-12"
          />
        </motion.div>
      )}

      {/* Layer 4: Gold light particles (Fastest) */}
      <motion.div
        style={{
          x: isMobile ? 0 : springX.get() * 1.2,
          y: isMobile ? 0 : springY.get() * 1.2
        }}
        className="absolute inset-0 w-full h-full pointer-events-none z-[-1]"
      >
        <div className="absolute top-1/3 left-1/4 w-1.5 h-1.5 bg-gold rounded-full filter blur-[1px] opacity-65 animate-ping" />
        <div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-gold/80 rounded-full filter blur-[1px] opacity-75 animate-pulse" />
        <div className="absolute top-1/2 right-[20%] w-1 h-1 bg-gold rounded-full opacity-50" />
      </motion.div>

      {/* ================= HEADER FILLER ================= */}
      <div className="h-6 w-full" />

      {/* ================= CENTER CONTENT ================= */}
      <div className="flex flex-col items-center justify-center text-center max-w-4xl flex-grow mt-12 md:mt-24">
        {/* Main Display Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="font-cormorant text-4xl sm:text-7xl italic font-normal tracking-wide text-soft-white mb-6 pr-1 leading-tight"
        >
          <GulayxanName glow={true} className="mr-2 sm:mr-3" />
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          className="font-inter text-xs sm:text-base text-silver/80 tracking-widest max-w-xl mx-auto uppercase mb-12 sm:mb-16 leading-relaxed"
        >
          {t('subtitle')}
        </motion.p>

        {/* ================= TWO FLOATING CARDS ================= */}
        <div className="flex flex-col sm:flex-row gap-6 w-full max-w-2xl px-4 justify-center items-stretch">
          {/* Card 📚: World of Books */}
          <motion.div
            onClick={() => onScrollToSection(4)} // LibrarySection is index 4 (0-indexed: 0-Intro, 1-Hero, 2-Map, 3-Interlaken, 4-Library)
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6, type: 'spring' }}
            whileHover={{ y: -8, scale: 1.02, boxShadow: '0 10px 30px rgba(245,158,11,0.15)' }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 bg-midnight/60 backdrop-blur-md border border-gold/30 rounded-xl p-6 cursor-pointer flex flex-col justify-between items-start text-left group hover:border-gold/60 transition-all duration-300 min-h-[140px]"
          >
            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center border border-gold/30 mb-4 group-hover:bg-gold/20 group-hover:border-gold transition-colors duration-300">
              <BookOpen className="w-5 h-5 text-gold" />
            </div>
            <div>
              <h3 className="font-cormorant italic text-lg sm:text-xl text-soft-white mb-2 font-bold tracking-wide">
                {t('cardBooksTitle')}
              </h3>
              <p className="text-silver/60 text-[11px] font-inter uppercase tracking-widest leading-relaxed">
                {t('cardBooksDesc')}
              </p>
            </div>
          </motion.div>

          {/* Card ✈️: Dreams of Travel */}
          <motion.div
            onClick={() => onScrollToSection(2)} // Dream Map is index 2 (0-indexed: 0-Intro, 1-Hero, 2-Map)
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6, type: 'spring' }}
            whileHover={{ y: -8, scale: 1.02, boxShadow: '0 10px 30px rgba(245,158,11,0.15)' }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 bg-midnight/60 backdrop-blur-md border border-gold/30 rounded-xl p-6 cursor-pointer flex flex-col justify-between items-start text-left group hover:border-gold/60 transition-all duration-300 min-h-[140px]"
          >
            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center border border-gold/30 mb-4 group-hover:bg-gold/20 group-hover:border-gold transition-colors duration-300">
              <Compass className="w-5 h-5 text-gold" />
            </div>
            <div>
              <h3 className="font-cormorant italic text-lg sm:text-xl text-soft-white mb-2 font-bold tracking-wide">
                {t('cardTravelTitle')}
              </h3>
              <p className="text-silver/60 text-[11px] font-inter uppercase tracking-widest leading-relaxed">
                {t('cardTravelDesc')}
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ================= SCROLL DOWN CHEVRON ================= */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        onClick={() => onScrollToSection(2)}
        className="flex flex-col items-center gap-1 cursor-pointer group text-silver/60 hover:text-gold transition-colors duration-300 mt-12"
      >
        <span className="text-[10px] font-inter font-semibold tracking-widest uppercase text-silver/50 group-hover:text-gold transition-colors">
          {tCommon('scrollDown')}
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5 text-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
