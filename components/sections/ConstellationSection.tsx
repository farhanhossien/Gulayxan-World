'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Sparkles, Star, X } from 'lucide-react';

// Position coordinates of our 5 interactive stars in percentages
const STARS_INFO = [
  { key: 'travel', left: '22%', top: '32%', label: 'Travel' },
  { key: 'reading', left: '42%', top: '62%', label: 'Reading' },
  { key: 'places', left: '78%', top: '48%', label: 'Places' },
  { key: 'life', left: '60%', top: '22%', label: 'Life' },
  { key: 'adventures', left: '32%', top: '78%', label: 'Adventures' }
] as const;

export default function ConstellationSection() {
  const t = useTranslations('Constellation');
  const [activeStar, setActiveStar] = useState<'travel' | 'reading' | 'places' | 'life' | 'adventures' | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Canvas drawing loop (background stars + constellation lines + shooting star)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let shootingStar: { x: number; y: number; dx: number; dy: number; length: number; opacity: number } | null = null;
    let lastShootingStarTime = Date.now();

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    // Main star Cartesian coordinates calculated on resize
    const getCartesianCoords = (starKey: string) => {
      const info = STARS_INFO.find(s => s.key === starKey);
      if (!info) return { x: 0, y: 0 };
      
      const pctX = parseFloat(info.left) / 100;
      const pctY = parseFloat(info.top) / 100;
      
      return {
        x: pctX * canvas.width,
        y: pctY * canvas.height
      };
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Draw glowing Constellation lines
      if (activeStar) {
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)';
        ctx.lineWidth = 1.5;
        ctx.shadowColor = '#f59e0b';
        ctx.shadowBlur = 8;

        const currentCoords = getCartesianCoords(activeStar);

        // Draw connections to other major stars depending on constellation pattern
        STARS_INFO.forEach(target => {
          if (target.key === activeStar) return;
          const targetCoords = getCartesianCoords(target.key);
          
          ctx.beginPath();
          ctx.moveTo(currentCoords.x, currentCoords.y);
          ctx.lineTo(targetCoords.x, targetCoords.y);
          ctx.stroke();
        });

        // Reset shadow
        ctx.shadowBlur = 0;
      }

      // 2. Draw shooting star
      const now = Date.now();
      if (!shootingStar && now - lastShootingStarTime > 10000) {
        // Trigger shooting star every 10 seconds
        shootingStar = {
          x: Math.random() * (canvas.width * 0.6),
          y: 0,
          dx: Math.random() * 4 + 4,
          dy: Math.random() * 2 + 2,
          length: Math.random() * 80 + 40,
          opacity: 1
        };
        lastShootingStarTime = now;
      }

      if (shootingStar) {
        ctx.strokeStyle = `rgba(255, 255, 255, ${shootingStar.opacity})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(shootingStar.x - shootingStar.dx * 5, shootingStar.y - shootingStar.dy * 5);
        ctx.stroke();

        // Move shooting star
        shootingStar.x += shootingStar.dx;
        shootingStar.y += shootingStar.dy;
        shootingStar.opacity -= 0.02;

        if (shootingStar.opacity <= 0 || shootingStar.x > canvas.width || shootingStar.y > canvas.height) {
          shootingStar = null;
        }
      }

      animId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, [activeStar]);

  return (
    <section className="relative w-full h-screen overflow-hidden flex flex-col justify-center items-center bg-midnight/25 z-10 select-none">
      
      {/* Background Starry Sky Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block z-0" />

      {/* Floating SVG Paper Lanterns */}
      <div className="absolute inset-0 pointer-events-none z-[1] overflow-hidden">
        {/* Lantern 1 */}
        <div className="absolute bottom-[-10%] left-[12%] animate-[floatLantern_25s_linear_infinite_0s] opacity-30">
          <svg className="w-6 h-8 fill-orange-500/60 filter blur-[0.5px]" viewBox="0 0 20 28">
            <rect x="2" y="2" width="16" height="20" rx="3" />
            <polygon points="5,22 15,22 10,27" />
          </svg>
        </div>
        {/* Lantern 2 */}
        <div className="absolute bottom-[-10%] left-[65%] animate-[floatLantern_32s_linear_infinite_8s] opacity-25">
          <svg className="w-5 h-7 fill-amber-500/50 filter blur-[0.5px]" viewBox="0 0 20 28">
            <rect x="2" y="2" width="16" height="20" rx="3" />
            <polygon points="5,22 15,22 10,27" />
          </svg>
        </div>
        {/* Lantern 3 */}
        <div className="absolute bottom-[-10%] right-[15%] animate-[floatLantern_28s_linear_infinite_4s] opacity-35">
          <svg className="w-7 h-9 fill-red-500/40 filter blur-[0.5px]" viewBox="0 0 20 28">
            <rect x="2" y="2" width="16" height="20" rx="3" />
            <polygon points="5,22 15,22 10,27" />
          </svg>
        </div>
      </div>

      {/* Title Overlay */}
      <div className="absolute top-20 text-center px-6 z-10 pointer-events-none">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.8 }}
          viewport={{ once: true }}
          className="font-cormorant text-xl sm:text-2xl italic text-gold tracking-wide"
        >
          {t('subtitle')}
        </motion.p>
      </div>

      {/* ================= INTERACTIVE STAR NODES ================= */}
      <div className="absolute inset-0 w-full h-full z-10">
        {STARS_INFO.map((star) => {
          const isSelected = activeStar === star.key;
          return (
            <div
              key={star.key}
              style={{ left: star.left, top: star.top }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              <button
                onClick={() => {
                  setActiveStar(isSelected ? null : star.key);
                }}
                className="relative group focus:outline-none min-h-[48px] min-w-[48px] flex items-center justify-center"
                aria-label={`Select ${star.key} star`}
              >
                {/* Outer pulsing ring */}
                <motion.div
                  animate={isSelected ? { scale: [1, 1.8, 1], opacity: [0.4, 0.8, 0.4] } : { scale: 1, opacity: 0.2 }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-gold/30 rounded-full border border-gold"
                />

                {/* Star Icon */}
                <Star
                  className={`w-6 h-6 transition-all duration-500 ${
                    isSelected
                      ? 'text-gold fill-gold scale-125 filter drop-shadow-[0_0_10px_#f59e0b]'
                      : 'text-silver/60 group-hover:text-gold group-hover:scale-110'
                  }`}
                />

                {/* Text Label */}
                <span className="absolute top-8 text-[9px] font-inter font-bold tracking-widest text-silver/60 uppercase group-hover:text-gold transition-colors">
                  {t(`clusters.${star.key}.title`)}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      {/* ================= STAR CLUSTER PANEL (SLIDING DRAWER) ================= */}
      <AnimatePresence>
        {activeStar && (
          <motion.div
            initial={{ opacity: 0, x: 50, y: '-50%' }}
            animate={{ opacity: 1, x: 0, y: '-50%' }}
            exit={{ opacity: 0, x: 50, y: '-50%' }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed right-6 top-1/2 -translate-y-1/2 w-[calc(100vw-48px)] sm:w-[320px] bg-midnight/90 backdrop-blur-md border border-gold/30 p-6 rounded-2xl shadow-[0_0_30px_rgba(245,158,11,0.15)] z-20"
          >
            {/* Close */}
            <button
              onClick={() => setActiveStar(null)}
              className="absolute top-4 right-4 text-silver/50 hover:text-gold focus:outline-none min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Close details panel"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Panel Content */}
            <div className="mt-4">
              <span className="text-[9px] font-inter font-bold tracking-widest text-gold/60 uppercase block mb-1">
                {t('panelTitle')}
              </span>
              <h3 className="font-cormorant text-2xl italic text-gold font-bold mb-4 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                {t(`clusters.${activeStar}.title`)}
              </h3>
              <p className="text-silver/85 text-xs font-inter leading-relaxed whitespace-pre-line border-t border-gold/15 pt-4">
                {t(`clusters.${activeStar}.desc`)}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        @keyframes floatLantern {
          0% { transform: translateY(110vh) translateX(0) rotate(0deg); }
          50% { transform: translateY(50vh) translateX(25px) rotate(3deg); }
          100% { transform: translateY(-10vh) translateX(0) rotate(-3deg); }
        }
      `}</style>
    </section>
  );
}
