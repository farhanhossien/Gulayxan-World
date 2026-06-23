'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { DESTINATION_IMAGES } from '@/lib/unsplash';
import DestinationModal from '../ui/DestinationModal';
import { Heart, Compass, Sparkles } from 'lucide-react';

interface DestinationsSectionProps {
  onScrollToSection: (index: number) => void;
}

export default function DestinationsSection({ onScrollToSection }: DestinationsSectionProps) {
  const t = useTranslations('Destinations');
  const [selectedDest, setSelectedDest] = useState<string | null>(null);

  const destinations = [
    { key: 'interlaken', featured: true },
    { key: 'lucerne', featured: false },
    { key: 'zurich', featured: false },
    { key: 'munich', featured: false },
    { key: 'berlin', featured: false },
    { key: 'paris', featured: false },
    { key: 'vienna', featured: false },
    { key: 'prague', featured: false },
    { key: 'tokyo', featured: false },
    { key: 'kyoto', featured: false },
    { key: 'reykjavik', featured: false },
    { key: 'santorini', featured: false }
  ];

  return (
    <section className="relative w-full min-h-screen py-20 px-6 sm:px-12 flex flex-col justify-center items-center bg-midnight/30 z-10">
      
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
          className="font-inter text-xs sm:text-sm text-silver/60 tracking-widest uppercase flex items-center justify-center gap-2"
        >
          <Compass className="w-4 h-4 text-gold animate-spin-slow" />
          {t('subtitle')}
        </motion.p>
      </div>

      {/* Horizontal / Vertical Slider Container */}
      <div className="w-full max-w-7xl flex flex-col md:flex-row overflow-y-visible md:overflow-x-auto md:overflow-y-hidden gap-6 py-8 px-2 md:px-4 snap-y md:snap-x scroll-smooth scrollbar-thin scrollbar-thumb-gold/50 scrollbar-track-transparent">
        {destinations.map((dest, index) => {
          const imageAsset = DESTINATION_IMAGES[dest.key as keyof typeof DESTINATION_IMAGES];
          
          return (
            <motion.div
              key={dest.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedDest(dest.key)}
              className={`snap-center shrink-0 rounded-2xl overflow-hidden relative cursor-pointer group border ${
                dest.featured
                  ? 'w-full md:w-[480px] h-[380px] border-gold shadow-[0_0_20px_rgba(245,158,11,0.2)]'
                  : 'w-full md:w-[260px] h-[380px] border-gold/20 hover:border-gold/50'
              } transition-all duration-500`}
            >
              {/* Destination Image */}
              <img
                src={imageAsset.hero}
                alt={t(`list.${dest.key}.name`)}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                loading="lazy"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/20 to-transparent group-hover:from-midnight/90 transition-all duration-500" />

              {/* Badges / Header overlay */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {dest.featured && (
                  <span className="bg-gold text-midnight text-[9px] font-inter font-bold tracking-widest uppercase px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                    <Heart className="w-3 h-3 fill-current" />
                    {t('favoriteBadge')}
                  </span>
                )}
              </div>

              {/* Text / Footer overlay */}
              <div className="absolute bottom-6 left-6 right-6 flex flex-col justify-end h-1/2">
                <h3 className="font-cormorant text-xl sm:text-2xl italic font-normal text-soft-white mb-2 tracking-wide">
                  {t(`list.${dest.key}.name`)}
                </h3>
                <p className="text-silver/60 text-[10px] font-inter uppercase tracking-wider line-clamp-2 mb-4">
                  {t(`list.${dest.key}.desc`)}
                </p>

                {/* Explore button inside Interlaken card */}
                {dest.featured && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onScrollToSection(3); // scroll to InterlakenSection (index 3)
                    }}
                    className="w-fit bg-gold hover:bg-gold/80 text-midnight text-[9px] font-inter font-bold tracking-widest uppercase px-4 py-2 rounded-full transition-all duration-300 flex items-center gap-1 shadow-lg focus:outline-none min-h-[32px]"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {t('visitInterlaken')}
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Details Modal */}
      {selectedDest && (
        <DestinationModal
          isOpen={!!selectedDest}
          onClose={() => setSelectedDest(null)}
          destinationKey={selectedDest}
          image={DESTINATION_IMAGES[selectedDest as keyof typeof DESTINATION_IMAGES].hero}
          isFavorite={selectedDest === 'interlaken'}
        />
      )}
    </section>
  );
}
