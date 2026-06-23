'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Quote } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface DestinationModalProps {
  isOpen: boolean;
  onClose: () => void;
  destinationKey: string;
  image: string;
  isFavorite: boolean;
}

export default function DestinationModal({
  isOpen,
  onClose,
  destinationKey,
  image,
  isFavorite
}: DestinationModalProps) {
  const t = useTranslations('Destinations');

  // Prevent scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 w-full h-full flex items-center justify-center z-50 p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 w-full h-full bg-midnight/90 backdrop-blur-md cursor-pointer z-[-1]"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="relative w-full max-w-3xl bg-[#0e0e24] border border-gold/30 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(245,158,11,0.15)] flex flex-col md:flex-row max-h-[85vh] md:max-h-none"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-midnight/80 border border-gold/30 rounded-full p-2 text-silver hover:text-gold hover:border-gold transition-all duration-300 z-10 focus:outline-none min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Close details"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left/Top: Hero Image Section */}
            <div className="relative w-full md:w-1/2 h-[220px] md:h-auto min-h-[220px] md:min-h-[450px]">
              <img
                src={image}
                alt={t(`list.${destinationKey}.name`)}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent via-[#0e0e24]/40 to-[#0e0e24]" />
              
              {/* Special Badge over photo */}
              <div className="absolute bottom-4 left-4 flex flex-col gap-2">
                {isFavorite ? (
                  <span className="bg-gold/90 text-midnight text-[11px] font-inter font-bold tracking-wider px-3 py-1 rounded-full shadow-[0_0_15px_#f59e0b]">
                    {t('favoriteBadge')}
                  </span>
                ) : (
                  <span className="bg-midnight/90 border border-gold/40 text-gold text-[10px] font-inter font-semibold tracking-wider px-3 py-1 rounded-full">
                    {t('onListBadge')}
                  </span>
                )}
              </div>
            </div>

            {/* Right/Bottom: Facts & Info Section */}
            <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[calc(85vh-220px)] md:max-h-none">
              <div>
                <h2 className="font-cormorant text-2xl sm:text-3xl text-soft-white italic border-b border-gold/20 pb-3 mb-4 pr-6">
                  {t(`list.${destinationKey}.name`)}
                </h2>

                <p className="text-silver/80 text-xs sm:text-sm font-inter leading-relaxed mb-6">
                  {t(`list.${destinationKey}.desc`)}
                </p>

                {/* Facts List */}
                <div className="mb-6">
                  <h3 className="text-gold text-[10px] font-inter font-bold tracking-widest uppercase mb-3 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    {t('factsTitle')}
                  </h3>
                  <ul className="space-y-2.5">
                    {t.raw(`list.${destinationKey}.facts`).map((fact: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-silver/70 leading-relaxed">
                        <span className="text-gold text-[10px] mt-1">•</span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Quote Block */}
              <div className="bg-midnight/40 border border-gold/15 p-4 rounded-xl relative mt-4">
                <Quote className="absolute top-2 right-3 w-8 h-8 text-gold/10 pointer-events-none" />
                <h4 className="text-gold text-[9px] font-inter font-bold tracking-widest uppercase mb-1.5">
                  {t('quoteTitle')}
                </h4>
                <p className="text-silver/80 text-[11px] font-inter italic leading-normal">
                  &quot;{t(`list.${destinationKey}.quote`)}&quot;
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
