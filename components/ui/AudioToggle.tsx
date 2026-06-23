'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { audioManager } from '@/lib/audio';
import { useTranslations } from 'next-intl';

export default function AudioToggle() {
  const [isMuted, setIsMuted] = useState(true);
  const t = useTranslations('Nav');

  useEffect(() => {
    // Initialize audio state
    setIsMuted(audioManager.getMuted());

    // Subscribe to updates
    const unsubscribe = audioManager.subscribe((muted) => {
      setIsMuted(muted);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const handleToggle = () => {
    audioManager.toggleMute();
  };

  return (
    <button
      onClick={handleToggle}
      className="flex items-center gap-2 bg-midnight/60 backdrop-blur-md border border-gold/30 rounded-full px-3 py-1.5 hover:border-gold/60 transition-all duration-300 z-50 text-[11px] font-inter font-semibold tracking-wider text-silver hover:text-gold group"
      aria-label="Toggle ambient music"
    >
      <span className="hidden sm:inline transition-opacity duration-300">
        {isMuted ? t('audioOff') : t('audioOn')}
      </span>

      <div className="relative w-4 h-4 flex items-center justify-center">
        {isMuted ? (
          <VolumeX className="w-4 h-4 text-silver group-hover:text-gold transition-colors" />
        ) : (
          <div className="flex items-end gap-[2px] h-3 w-4 justify-center">
            {/* Elegant audio bar animations */}
            <motion.span
              animate={{ height: ['2px', '12px', '2px'] }}
              transition={{ duration: 1, repeat: Infinity, delay: 0.1 }}
              className="w-[2px] bg-gold rounded-full"
            />
            <motion.span
              animate={{ height: ['2px', '8px', '2px'] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: 0.3 }}
              className="w-[2px] bg-gold rounded-full"
            />
            <motion.span
              animate={{ height: ['2px', '10px', '2px'] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: 0.5 }}
              className="w-[2px] bg-gold rounded-full"
            />
          </div>
        )}
      </div>
    </button>
  );
}
