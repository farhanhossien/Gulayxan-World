'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import GulayxanName from '../ui/GulayxanName';

export default function OutroSection() {
  const t = useTranslations('Outro');
  const [started, setStarted] = useState(false);
  const [phase, setPhase] = useState(1);

  const handleStart = () => {
    if (started) return;
    setStarted(true);

    // Climax outro timing loop
    setTimeout(() => setPhase(2), 3000); // 3s -> Fade Earth, start phrase reveals
    setTimeout(() => setPhase(3), 10000); // 10s -> Show final emotional message
  };

  // Phrases for Phase 2
  const lines = ['line1', 'line2', 'line3', 'line4', 'line5', 'line6'] as const;

  return (
    <motion.section
      onViewportEnter={handleStart}
      viewport={{ once: true, amount: 0.3 }}
      className="relative w-full h-screen overflow-hidden flex flex-col justify-center items-center text-center px-6 bg-midnight z-10 select-none"
    >
      
      {/* Background starlight glow */}
      <div className="absolute inset-0 w-full h-full bg-[#080812] pointer-events-none z-[-2]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] bg-radial-gradient from-gold/5 to-transparent rounded-full filter blur-[150px] pointer-events-none z-[-1]" />

      <AnimatePresence mode="wait">
        {/* ================= PHASE 1: EARTH ZOOM OUT ================= */}
        {phase === 1 && started && (
          <motion.div
            key="earth-phase"
            initial={{ scale: 2.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            transition={{ duration: 2.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center justify-center"
          >
            {/* Custom 3D Art-style CSS Earth Globe */}
            <div className="relative w-44 h-44 rounded-full bg-gradient-to-tr from-blue-900 via-sky-700 to-indigo-950 overflow-hidden shadow-[inset_-20px_-20px_50px_rgba(0,0,0,0.85),0_0_35px_rgba(30,144,255,0.45)]">
              {/* Spinning continents silhouette vectors */}
              <div className="absolute inset-0 w-[200%] h-full opacity-35 bg-[radial-gradient(circle_at_20%_30%,#2e7d32_10%,transparent_10%),radial-gradient(circle_at_60%_70%,#1b5e20_15%,transparent_15%),radial-gradient(circle_at_40%_20%,#388e3c_12%,transparent_12%)] animate-[spinEarth_20s_linear_infinite]" />
              
              {/* Spinning cloud layers */}
              <div className="absolute inset-0 w-[200%] h-full opacity-40 bg-[radial-gradient(circle_at_10%_20%,#ffffff_8%,transparent_8%),radial-gradient(circle_at_50%_60%,#ffffff_12%,transparent_12%),radial-gradient(circle_at_80%_40%,#ffffff_10%,transparent_10%)] animate-[spinEarth_15s_linear_infinite_reverse]" />
            </div>
            <span className="text-[10px] font-inter text-silver/40 tracking-widest uppercase mt-6 animate-pulse">
              Observing Home...
            </span>
          </motion.div>
        )}

        {/* ================= PHASE 2: WORD BY WORD TRANSITIONS ================= */}
        {phase === 2 && (
          <motion.div
            key="text-phase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="flex flex-col gap-4 max-w-lg px-4"
          >
            {lines.map((lineKey, index) => (
              <motion.p
                key={lineKey}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 1.1, // Stagger text appearance
                  ease: 'easeOut'
                }}
                className={`font-cormorant italic text-soft-white/90 leading-tight ${
                  index === 5
                    ? 'text-lg sm:text-2xl text-gold font-bold tracking-wider mt-4'
                    : 'text-base sm:text-xl'
                }`}
              >
                {t(lineKey)}
              </motion.p>
            ))}
          </motion.div>
        )}

        {/* ================= PHASE 3: FINAL EMOTIONAL CLIMAX ================= */}
        {phase === 3 && (
          <motion.div
            key="climax-phase"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
            className="flex flex-col items-center gap-4"
          >
            <motion.h2
              animate={{ opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="font-playfair italic font-normal text-3xl sm:text-5xl text-gold select-none leading-normal tracking-wide"
              style={{ textShadow: '0 0 25px rgba(245,158,11,0.5)' }}
            >
              <GulayxanName spaced glow={true} />
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 1.5, duration: 1.5 }}
              className="font-cormorant italic text-lg sm:text-2xl text-soft-white/80"
            >
              {t('finalMessage').split(',').slice(1).join(',').trim()} {/* Grab suffix 'the journey continues...' */}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        @keyframes spinEarth {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </motion.section>
  );
}
