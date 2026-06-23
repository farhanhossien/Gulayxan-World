'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import confetti from 'canvas-confetti';

interface EnvelopeCardProps {
  color: 'white' | 'cream' | 'gold' | 'lavender' | 'dusty-rose';
  title: string;
  content: string;
}

export default function EnvelopeCard({ color, title, content }: EnvelopeCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Set colors based on theme choice
  const colorMap = {
    white: {
      bg: 'bg-slate-100',
      border: 'border-slate-300',
      text: 'text-slate-800',
      flap: 'border-t-slate-200',
      pocket: 'bg-slate-50'
    },
    cream: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      text: 'text-amber-900',
      flap: 'border-t-amber-100',
      pocket: 'bg-amber-100/50'
    },
    gold: {
      bg: 'bg-[#b8860b]/90',
      border: 'border-gold/60',
      text: 'text-white',
      flap: 'border-t-[#966d03]',
      pocket: 'bg-[#966d03]/70'
    },
    lavender: {
      bg: 'bg-purple-100',
      border: 'border-purple-300',
      text: 'text-purple-900',
      flap: 'border-t-purple-200',
      pocket: 'bg-purple-50'
    },
    'dusty-rose': {
      bg: 'bg-rose-100',
      border: 'border-rose-300',
      text: 'text-rose-900',
      flap: 'border-t-rose-200',
      pocket: 'bg-rose-50'
    }
  };

  const currentColors = colorMap[color];

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);

    // Trigger gold confetti burst
    setTimeout(() => {
      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.65 },
        colors: ['#f59e0b', '#fbbf24', '#fef3c7', '#ffffff'],
        disableForReducedMotion: true
      });
    }, 450);
  };

  return (
    <>
      {/* Floating Interactive Envelope (Unopened State) */}
      {!isOpen && (
        <motion.div
          onClick={handleOpen}
          whileHover={{ scale: 1.08, rotateY: 10 }}
          whileTap={{ scale: 0.95 }}
          className={`relative w-[180px] h-[120px] sm:w-[240px] sm:h-[160px] ${currentColors.bg} border-2 ${currentColors.border} rounded-lg shadow-[0_15px_35px_rgba(0,0,0,0.4)] cursor-pointer group flex flex-col items-center justify-center p-4 text-center z-10`}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Subtle Outer Glow */}
          <div className="absolute inset-0 rounded-lg group-hover:shadow-[0_0_25px_rgba(245,158,11,0.4)] transition-shadow duration-300 pointer-events-none" />

          {/* Letter Seal / Stamp */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 bg-gold border-2 border-white rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
            <span className="font-playfair italic text-xs sm:text-sm text-midnight">G</span>
          </div>

          <h3 className="font-cormorant italic text-sm sm:text-base text-midnight font-bold mt-auto tracking-wide">
            {title.split(' ').slice(1).join(' ')} {/* Remove icon for front label */}
          </h3>
        </motion.div>
      )}

      {/* Full-Screen Open Letter Overlay */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 w-full h-full flex items-center justify-center z-50 p-4 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 w-full h-full bg-midnight/90 backdrop-blur-md cursor-pointer z-[-1]"
            />

            {/* Letter Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-full max-w-lg bg-[#faf6f0] border border-gold/40 rounded-xl overflow-hidden shadow-[0_20px_50px_rgba(245,158,11,0.25)] p-8 sm:p-10 flex flex-col"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 bg-midnight/5 border border-midnight/10 rounded-full p-1.5 text-midnight/60 hover:text-gold hover:border-gold transition-all duration-300 z-10 focus:outline-none min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Close letter"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Decorative Header */}
              <div className="flex justify-center mb-6">
                <div className="w-12 h-12 bg-gold/10 border border-gold/40 rounded-full flex items-center justify-center">
                  <span className="font-playfair italic text-lg text-gold">G</span>
                </div>
              </div>

              {/* Letter Title */}
              <h2 className="font-cormorant text-xl sm:text-2xl text-center text-midnight font-bold tracking-wide mb-6 pb-2 border-b border-gold/20">
                {title}
              </h2>

              {/* Handwritten content */}
              <div className="font-handwritten text-[#2b2b48] text-base sm:text-lg leading-relaxed whitespace-pre-line tracking-wide">
                {content}
              </div>

              {/* Decorative Footer Signature */}
              <div className="mt-8 text-right font-handwritten text-gold text-lg sm:text-xl">
                ✦ Gulayxan
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
