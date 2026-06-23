'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Sparkles, HelpCircle } from 'lucide-react';

export default function HeritageSection() {
  const t = useTranslations('Heritage');
  const [selectedPattern, setSelectedPattern] = useState<string | null>(null);

  const patterns = [
    {
      key: 'uy',
      // Muyiz horn pattern
      svgPath: 'M 10 50 Q 30 20, 50 50 T 90 50'
    },
    {
      key: 'gul',
      // Gul flower pattern
      svgPath: 'M 50 10 A 15 15 0 0 1 65 25 A 15 15 0 0 1 50 40 A 15 15 0 0 1 35 25 A 15 15 0 0 1 50 10 Z'
    },
    {
      key: 'ay',
      // Ay moon pattern
      svgPath: 'M 30 20 A 30 30 0 1 0 70 80 A 25 25 0 1 1 30 20 Z'
    }
  ];

  return (
    <section className="relative w-full min-h-screen py-20 px-6 sm:px-12 flex flex-col justify-center items-center overflow-hidden z-10">
      
      {/* ================= BACKGROUND CULTURE PALETTE ================= */}
      {/* Terracotta to deep blue gradient */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-tr from-[#2d0e06] via-midnight to-[#050e26] pointer-events-none z-[-2]" />
      
      {/* Soft moving desert winds dust glow */}
      <div className="absolute bottom-[-10%] left-[-20%] w-[80vw] h-[50vh] bg-radial-gradient from-terracotta/10 to-transparent rounded-full filter blur-[100px] pointer-events-none z-[-1] animate-[pulse_8s_infinite_alternate]" />
      <div className="absolute top-[-10%] right-[-10%] w-[60vw] h-[60vh] bg-radial-gradient from-swiss-blue/10 to-transparent rounded-full filter blur-[120px] pointer-events-none z-[-1] animate-[pulse_10s_infinite]" />

      {/* Header */}
      <div className="text-center max-w-2xl mb-12 sm:mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-cormorant text-3xl sm:text-5xl italic font-normal tracking-wide text-soft-white mb-4"
        >
          {t('title')}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-inter text-xs sm:text-sm text-silver/60 tracking-widest uppercase"
        >
          {t('subtitle')}
        </motion.p>
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* ================= LEFT SIDE: ARAL SEA & LANGUAGE ================= */}
        <div className="flex flex-col gap-6">
          {/* Card 1: Language */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-midnight/50 border border-gold/15 p-6 rounded-2xl relative overflow-hidden"
          >
            <h3 className="text-gold text-[10px] font-inter font-bold tracking-widest uppercase mb-3">
              {t('languageTitle')}
            </h3>
            <p className="font-cormorant text-xl sm:text-2xl italic text-soft-white/90 mb-3 font-medium">
              {t('languagePhrase')}
            </p>
            <p className="text-silver/60 text-xs font-inter leading-relaxed">
              {t('languageMeaning')}
            </p>
          </motion.div>

          {/* Card 2: Poetic Aral Sea */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="bg-midnight/50 border border-gold/15 p-6 rounded-2xl relative overflow-hidden h-[240px] flex flex-col justify-between"
          >
            <div>
              <h3 className="text-gold text-[10px] font-inter font-bold tracking-widest uppercase mb-3">
                {t('aralTitle')}
              </h3>
              <p className="text-silver/80 text-xs font-inter leading-relaxed max-w-sm">
                {t('aralText')}
              </p>
            </div>

            {/* Abstract flowing water/desert wave animation */}
            <div className="absolute bottom-0 left-0 right-0 h-16 w-full overflow-hidden pointer-events-none z-[1] opacity-35">
              <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="w-full h-full fill-current text-terracotta">
                <motion.path
                  animate={{ d: [
                    'M 0 10 Q 25 5, 50 10 T 100 10 L 100 20 L 0 20 Z',
                    'M 0 10 Q 25 15, 50 10 T 100 10 L 100 20 L 0 20 Z',
                    'M 0 10 Q 25 5, 50 10 T 100 10 L 100 20 L 0 20 Z'
                  ] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                />
              </svg>
              <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="w-full h-full absolute top-0 left-0 fill-current text-swiss-blue opacity-40">
                <motion.path
                  animate={{ d: [
                    'M 0 12 Q 35 15, 60 10 T 100 12 L 100 20 L 0 20 Z',
                    'M 0 12 Q 35 8, 60 12 T 100 12 L 100 20 L 0 20 Z',
                    'M 0 12 Q 35 15, 60 10 T 100 12 L 100 20 L 0 20 Z'
                  ] }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                />
              </svg>
            </div>
          </motion.div>
        </div>

        {/* ================= RIGHT SIDE: INTERACTIVE ORNAMENTS ================= */}
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-midnight/50 border border-gold/15 p-6 rounded-2xl flex flex-col items-center text-center"
          >
            <h3 className="text-gold text-[10px] font-inter font-bold tracking-widest uppercase mb-2">
              {t('patternsTitle')}
            </h3>
            <p className="text-silver/60 text-xs font-inter mb-6 leading-relaxed">
              {t('patternsDesc')}
            </p>

            {/* Pattern tiles wrapper */}
            <div className="flex gap-4 justify-center w-full">
              {patterns.map((pat) => (
                <motion.button
                  key={pat.key}
                  onClick={() => setSelectedPattern(selectedPattern === pat.key ? null : pat.key)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-24 h-24 rounded-xl border flex flex-col items-center justify-center p-3 transition-all duration-300 focus:outline-none ${
                    selectedPattern === pat.key
                      ? 'bg-terracotta/20 border-gold shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                      : 'bg-midnight border-gold/15 hover:border-gold/50'
                  }`}
                  aria-label={`Show info about ${pat.key} pattern`}
                >
                  <svg viewBox="0 0 100 100" className="w-12 h-12 stroke-gold stroke-2 fill-none overflow-visible">
                    <path d={pat.svgPath} />
                  </svg>
                  <span className="text-[10px] font-inter font-semibold tracking-wider text-silver/60 mt-2 block">
                    {t(`patterns.${pat.key}.name`)}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* Selected Pattern Description Drawer */}
            <div className="h-16 w-full flex items-center justify-center mt-6">
              <AnimatePresence mode="wait">
                {selectedPattern ? (
                  <motion.div
                    key={selectedPattern}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="text-xs text-silver/80 font-inter leading-relaxed max-w-xs"
                  >
                    <strong className="text-gold block mb-1">
                      {t(`patterns.${selectedPattern}.name`)}
                    </strong>
                    {t(`patterns.${selectedPattern}.desc`)}
                  </motion.div>
                ) : (
                  <motion.div
                    key="none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    className="text-[11px] font-inter text-silver/40 flex items-center gap-1.5"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    Tap an ornament to learn its meaning
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Core Cultural Quote */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-midnight/35 border border-gold/10 p-6 rounded-2xl text-center shadow-lg"
          >
            <p className="font-cormorant italic text-lg sm:text-2xl text-gold/90">
              &quot;{t('heritageQuote')}&quot;
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
