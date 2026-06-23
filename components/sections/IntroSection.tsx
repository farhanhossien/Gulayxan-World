'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import dynamic from 'next/dynamic';
import GulayxanName from '../ui/GulayxanName';

// Dynamically import the 3D Globe to avoid heavy initial chunks and SSR issues
const GlobeCanvas = dynamic(() => import('../ui/GlobeCanvas'), {
  ssr: false,
  loading: () => (
    <div className="w-[300px] h-[300px] flex items-center justify-center text-gold/40 text-xs font-inter uppercase tracking-widest animate-pulse">
      Drawing stars...
    </div>
  )
});

interface IntroSectionProps {
  onEnter: () => void;
}

export default function IntroSection({ onEnter }: IntroSectionProps) {
  const [phase, setPhase] = useState(1);
  const [isEntering, setIsEntering] = useState(false);
  const t = useTranslations('Intro');
  const tCommon = useTranslations('Common');

  useEffect(() => {
    // Phase transitions based on timing spec
    const t2 = setTimeout(() => setPhase(2), 2000); // 2s -> Phrase
    const t3 = setTimeout(() => setPhase(3), 4000); // 4s -> Globe
    const t4 = setTimeout(() => setPhase(4), 6000); // 6s -> Name reveal

    return () => {
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  const handleEnterClick = () => {
    setIsEntering(true);
    // Smooth transition into the universe
    setTimeout(() => {
      onEnter();
    }, 1000);
  };

  return (
    <AnimatePresence>
      {!isEntering && (
        <motion.div
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
          className="fixed inset-0 w-full h-full bg-[#0a0a1a] z-[99] flex flex-col items-center justify-center overflow-hidden text-center px-6"
        >
          {/* Phase 1: Expanding Center Dot */}
          {phase === 1 && (
            <motion.div
              initial={{ scale: 0.1, opacity: 0 }}
              animate={{ scale: [1, 25], opacity: [0.8, 1, 0] }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
              className="w-2 h-2 bg-soft-white rounded-full absolute"
            />
          )}

          {/* Intro Content Wrapper */}
          <div className="relative z-10 w-full max-w-lg flex flex-col items-center justify-center min-h-[300px]">
            {/* Phase 2: Letter-by-letter phrase reveal */}
            {phase === 2 && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.8 }}
                className="font-cormorant italic text-lg sm:text-2xl text-soft-white/90 leading-relaxed px-4"
              >
                {t('line1')}
              </motion.p>
            )}

            {/* Phase 3: Wireframe Globe fades in */}
            {phase === 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 1 }}
                className="w-full flex flex-col items-center"
              >
                <div className="w-[300px] h-[300px] flex items-center justify-center">
                  <GlobeCanvas />
                </div>
              </motion.div>
            )}

            {/* Phase 4: Name Reveal + Subtitle + Enter Button */}
            {phase === 4 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="flex flex-col items-center gap-6"
              >
                {/* Glowing Name Reveal */}
                <h1 className="text-4xl sm:text-6xl tracking-widest select-none leading-none">
                  ✦ <GulayxanName spaced glow={true} className="mx-2" /> ✦
                </h1>

                {/* Subtitle */}
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.8 }}
                  className="font-inter text-xs sm:text-sm text-silver/70 tracking-widest uppercase"
                >
                  {t('line2')}
                </motion.p>

                {/* Enter Button */}
                <motion.button
                  onClick={handleEnterClick}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.5, type: 'spring', stiffness: 120 }}
                  whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(245,158,11,0.4)' }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-6 px-8 py-3 bg-transparent border border-gold rounded-full text-gold font-inter font-semibold tracking-widest text-xs uppercase hover:bg-gold hover:text-midnight transition-all duration-300 shadow-[0_0_15px_rgba(245,158,11,0.15)] focus:outline-none min-h-[48px]"
                >
                  {tCommon('enter')}
                </motion.button>
              </motion.div>
            )}
          </div>

          {/* Static audio hint helper in lower corner */}
          {phase >= 2 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="absolute bottom-6 text-[10px] font-inter text-silver tracking-widest uppercase select-none hidden sm:block pointer-events-none"
            >
              {t('instructions')}
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
