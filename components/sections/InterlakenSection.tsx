'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { INTERLAKEN_ASSETS } from '@/lib/unsplash';
import { Mountain, Compass, Wind, Sparkles } from 'lucide-react';

export default function InterlakenSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const t = useTranslations('Interlaken');
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);

  // Monitor scroll progress of the 300vh container
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end']
  });

  // Layer parallax transforms
  const skyY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const mountainsY = useTransform(scrollYProgress, [0, 1], ['0%', '-5%']);
  const lakeY = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);
  const fgY = useTransform(scrollYProgress, [0, 1], ['0%', '-25%']);

  // Scene opacity/y transitions based on scroll percentage
  const scene1Opacity = useTransform(scrollYProgress, [0, 0.25, 0.28], [1, 1, 0]);
  const scene1Y = useTransform(scrollYProgress, [0, 0.25], [0, -30]);

  const scene2Opacity = useTransform(scrollYProgress, [0.24, 0.3, 0.5, 0.54], [0, 1, 1, 0]);
  const scene2Y = useTransform(scrollYProgress, [0.24, 0.3, 0.5, 0.54], [30, 0, 0, -30]);

  const scene3Opacity = useTransform(scrollYProgress, [0.5, 0.56, 0.76, 0.8], [0, 1, 1, 0]);
  const scene3Y = useTransform(scrollYProgress, [0.5, 0.56, 0.76, 0.8], [30, 0, 0, -30]);

  const scene4Opacity = useTransform(scrollYProgress, [0.76, 0.82, 1], [0, 1, 1]);
  const scene4Y = useTransform(scrollYProgress, [0.76, 0.82], [30, 0]);

  // Sunrise sky color overlay
  const sunriseOverlayOpacity = useTransform(scrollYProgress, [0, 0.35], [0.65, 0]);
  // Sunset sky color overlay
  const sunsetOverlayOpacity = useTransform(scrollYProgress, [0.65, 1], [0, 0.7]);

  // Convert opacity values to flex/none display styles to prevent absolute layout collisions
  const scene1Display = useTransform(scene1Opacity, (o) => o > 0.01 ? "flex" : "none");
  const scene2Display = useTransform(scene2Opacity, (o) => o > 0.01 ? "flex" : "none");
  const scene3Display = useTransform(scene3Opacity, (o) => o > 0.01 ? "flex" : "none");
  const scene4Display = useTransform(scene4Opacity, (o) => o > 0.01 ? "flex" : "none");

  return (
    <div ref={sectionRef} className="relative h-[300vh] w-full bg-midnight select-none">
      
      {/* Sticky viewport container */}
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        
        {/* ================= STICKY PARALLAX LAYERS ================= */}
        
        {/* Layer 1: Sky */}
        <motion.div style={{ y: skyY }} className="absolute inset-0 w-full h-[120%] pointer-events-none z-0">
          <img
            src={INTERLAKEN_ASSETS.sky}
            alt="Sky"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </motion.div>

        {/* Sunrise color overlay */}
        <motion.div
          style={{ opacity: sunriseOverlayOpacity }}
          className="absolute inset-0 bg-gradient-to-t from-amber-600/30 via-purple-900/40 to-transparent pointer-events-none z-[1] mix-blend-color-burn"
        />

        {/* Sunset color overlay */}
        <motion.div
          style={{ opacity: sunsetOverlayOpacity }}
          className="absolute inset-0 bg-gradient-to-t from-orange-500/45 via-red-950/20 to-transparent pointer-events-none z-[1] mix-blend-color-dodge"
        />

        {/* Layer 2: Mountains */}
        <motion.div style={{ y: mountainsY }} className="absolute inset-0 w-full h-[120%] pointer-events-none z-[2]">
          <img
            src={INTERLAKEN_ASSETS.mountains}
            alt="Mountains"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </motion.div>

        {/* Layer 3: Lake Brienzersee */}
        <motion.div style={{ y: lakeY }} className="absolute inset-0 w-full h-[120%] pointer-events-none z-[3]">
          <img
            src={INTERLAKEN_ASSETS.lake}
            alt="Lake"
            className="w-full h-full object-cover opacity-80"
            loading="lazy"
          />
        </motion.div>

        {/* Layer 4: Foreground elements / silhouettes */}
        <motion.div style={{ y: fgY }} className="absolute inset-0 w-full h-[120%] pointer-events-none z-[4] flex items-end">
          <div className="w-full h-1/4 bg-gradient-to-t from-midnight via-midnight/90 to-transparent" />
        </motion.div>

        {/* Global Dark Section Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-midnight/80 via-transparent to-midnight/85 pointer-events-none z-[5]" />

        {/* ================= SCENE OVERLAYS (SCROLL-DRIVEN) ================= */}

        {/* Scene 1 — Dawn */}
        <motion.div
          style={{ opacity: scene1Opacity, y: scene1Y, display: scene1Display }}
          className="absolute inset-0 w-full h-full flex flex-col items-center justify-center text-center p-6 z-10"
        >
          <div className="max-w-2xl bg-midnight/35 backdrop-blur-sm border border-gold/15 p-8 rounded-2xl">
            <h2 className="font-cormorant text-2xl sm:text-4xl italic text-soft-white mb-6">
              {t('title')}
            </h2>
            <div className="w-12 h-[1px] bg-gold/50 mx-auto mb-6" />
            <p className="font-cormorant italic text-lg sm:text-2xl text-gold/90 max-w-lg leading-relaxed">
              &quot;{t('scene1_quote')}&quot;
            </p>
          </div>
        </motion.div>

        {/* Scene 2 — The Lake (Brienzersee) + SVG Birds */}
        <motion.div
          style={{ opacity: scene2Opacity, y: scene2Y, display: scene2Display }}
          className="absolute inset-0 w-full h-full flex items-center justify-center p-6 z-10 opacity-0 pointer-events-none"
        >
          <div className="max-w-xl text-center bg-midnight/40 backdrop-blur-md border border-gold/25 p-8 rounded-2xl">
            <h3 className="font-cormorant text-xl sm:text-3xl text-gold italic mb-4 flex items-center justify-center gap-2">
              <Wind className="w-5 h-5 text-gold" />
              {t('lake_title')}
            </h3>
            <p className="text-silver/90 text-xs sm:text-sm font-inter leading-relaxed">
              {t('lake_desc')}
            </p>
          </div>

          {/* Animated SVG Flying Birds */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-[2]">
            {/* Bird 1 */}
            <div className="absolute top-[20%] left-[-10%] animate-[slideRight_18s_linear_infinite]">
              <svg className="w-10 h-6 fill-gold/50 animate-bounce" viewBox="0 0 30 10">
                <path d="M 0,5 C 5,0 10,0 15,5 C 20,0 25,0 30,5 C 25,7 20,7 15,5 C 10,7 5,7 0,5 Z" />
              </svg>
            </div>
            {/* Bird 2 */}
            <div className="absolute top-[35%] left-[-15%] animate-[slideRight_22s_linear_infinite_2s]">
              <svg className="w-8 h-5 fill-gold/30 animate-bounce" viewBox="0 0 30 10">
                <path d="M 0,5 C 5,0 10,0 15,5 C 20,0 25,0 30,5 C 25,7 20,7 15,5 C 10,7 5,7 0,5 Z" />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* Scene 3 — Adventure & Hotspots */}
        <motion.div
          style={{ opacity: scene3Opacity, y: scene3Y, display: scene3Display }}
          className="absolute inset-0 w-full h-full flex flex-col items-center justify-center p-6 z-10 opacity-0 pointer-events-none"
        >
          <div className="max-w-xl text-center mb-8 bg-midnight/40 backdrop-blur-sm p-4 rounded-xl border border-gold/15">
            <h3 className="font-cormorant text-xl sm:text-2xl text-soft-white italic mb-2">
              {t('adventure_title')}
            </h3>
            <p className="text-silver/70 text-xs font-inter">
              {t('adventure_desc')}
            </p>
          </div>

          {/* Hotspots Interactive Area */}
          <div className="relative w-full max-w-lg h-[240px] border border-gold/25 rounded-2xl bg-midnight/35 backdrop-blur-md overflow-hidden shadow-2xl">
            {/* Hotspot 1: Paragliding */}
            <div className="absolute top-[25%] left-[20%]">
              <button
                onClick={() => setActiveHotspot(activeHotspot === 'paragliding' ? null : 'paragliding')}
                className="w-8 h-8 rounded-full bg-gold border-2 border-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-transform duration-300 focus:outline-none animate-pulse"
                aria-label="Reveal paragliding info"
              >
                <Wind className="w-4 h-4 text-midnight" />
              </button>
            </div>

            {/* Hotspot 2: Cable Car */}
            <div className="absolute top-[55%] left-[75%]">
              <button
                onClick={() => setActiveHotspot(activeHotspot === 'cablecar' ? null : 'cablecar')}
                className="w-8 h-8 rounded-full bg-gold border-2 border-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-transform duration-300 focus:outline-none animate-pulse"
                aria-label="Reveal Harder Kulm viewpoint info"
              >
                <Mountain className="w-4 h-4 text-midnight" />
              </button>
            </div>

            {/* Hotspot 3: Hiking Trails */}
            <div className="absolute top-[75%] left-[40%]">
              <button
                onClick={() => setActiveHotspot(activeHotspot === 'hiking' ? null : 'hiking')}
                className="w-8 h-8 rounded-full bg-gold border-2 border-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-transform duration-300 focus:outline-none animate-pulse"
                aria-label="Reveal Alpine trails info"
              >
                <Compass className="w-4 h-4 text-midnight" />
              </button>
            </div>

            {/* Hotspot details popover overlay */}
            <AnimatePresence>
              {activeHotspot && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute bottom-4 left-4 right-4 bg-midnight/90 border border-gold/40 p-4 rounded-xl shadow-2xl z-20 flex justify-between items-start"
                >
                  <div>
                    <h4 className="font-cormorant text-base italic text-gold font-bold mb-1 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      {t(`hotspots.${activeHotspot}.title`)}
                    </h4>
                    <p className="text-silver/85 text-xs font-inter leading-relaxed">
                      {t(`hotspots.${activeHotspot}.text`)}
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveHotspot(null)}
                    className="text-silver/50 hover:text-gold text-xs font-inter focus:outline-none ml-2 uppercase tracking-wider"
                  >
                    Close
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Scene 4 — Golden Hour Outro */}
        <motion.div
          style={{ opacity: scene4Opacity, y: scene4Y, display: scene4Display }}
          className="absolute inset-0 w-full h-full flex flex-col items-center justify-center text-center p-6 z-10 opacity-0 pointer-events-none"
        >
          <div className="max-w-xl bg-midnight/40 backdrop-blur-md border border-gold/30 p-8 rounded-2xl shadow-2xl">
            <p className="font-cormorant italic text-2xl sm:text-4xl text-gold/90 leading-relaxed">
              &quot;{t('golden_hour_quote')}&quot;
            </p>
            <div className="w-12 h-[1px] bg-gold/40 mx-auto my-6" />
            <span className="text-[10px] font-inter text-silver/50 tracking-widest uppercase">
              Interlaken, Switzerland
            </span>
          </div>
        </motion.div>

      </div>

      {/* Tailwind utility classes for SVG birds animations */}
      <style jsx global>{`
        @keyframes slideRight {
          0% { transform: translateX(-10vw) scaleX(1); }
          50% { transform: translateX(50vw) scaleX(1); }
          51% { transform: translateX(50vw) scaleX(-1); }
          100% { transform: translateX(-10vw) scaleX(-1); }
        }
      `}</style>
    </div>
  );
}
