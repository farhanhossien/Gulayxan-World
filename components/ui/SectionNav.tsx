'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Compass, BookOpen, Mountain, Mail, Sparkles } from 'lucide-react';

interface SectionNavProps {
  activeSection: number;
  scrollToSection: (index: number) => void;
  visible: boolean; // only show nav after intro is completed
}

export default function SectionNav({ activeSection, scrollToSection, visible }: SectionNavProps) {
  const t = useTranslations('Nav');

  if (!visible) return null;

  // List of all sections for desktop vertical dots
  const desktopSections = [
    { id: 1, key: 'home' },
    { id: 2, key: 'map' },
    { id: 3, key: 'interlaken' },
    { id: 4, key: 'books' },
    { id: 5, key: 'roots' },
    { id: 6, key: 'stars' },
    { id: 7, key: 'letters' },
    { id: 8, key: 'outro' }
  ];

  // 5 main sections for mobile bottom bar
  const mobileSections = [
    { id: 1, key: 'home', icon: Sparkles },
    { id: 2, key: 'map', icon: Compass },
    { id: 3, key: 'interlaken', icon: Mountain },
    { id: 4, key: 'books', icon: BookOpen },
    { id: 7, key: 'letters', icon: Mail }
  ];

  return (
    <>
      {/* Desktop Vertical Dots (Right Side) */}
      <nav className="fixed right-6 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-4 z-40">
        {desktopSections.map(({ id, key }) => {
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className="group relative flex items-center justify-end w-8 h-8 focus:outline-none"
              aria-label={`Scroll to ${t(key)}`}
            >
              {/* Tooltip */}
              <span className="absolute right-10 scale-0 group-hover:scale-100 transition-all duration-300 origin-right bg-midnight/80 backdrop-blur-md border border-gold/30 text-gold text-[11px] px-3 py-1 rounded-full whitespace-nowrap opacity-0 group-hover:opacity-100 font-inter font-semibold tracking-wider">
                {t(key)}
              </span>

              {/* Indicator Dot */}
              <div className="relative w-4 h-4 flex items-center justify-center">
                <motion.div
                  className={`rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-3 h-3 bg-gold border border-gold shadow-[0_0_10px_#f59e0b]'
                      : 'w-2 h-2 bg-silver/40 group-hover:bg-gold/60 border border-transparent'
                  }`}
                  animate={isActive ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                  transition={{ duration: 0.5, repeat: isActive ? Infinity : 0, repeatDelay: 5 }}
                />
              </div>
            </button>
          );
        })}
      </nav>

      {/* Mobile Bottom Bar */}
      <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-midnight/85 backdrop-blur-lg border-t border-gold/20 py-2 px-6 flex justify-around items-center z-40 pb-safe shadow-[0_-10px_30px_rgba(10,10,26,0.5)]">
        {mobileSections.map(({ id, key, icon: Icon }) => {
          const isActive =
            id === 7
              ? activeSection === 7
              : id === 1
              ? activeSection <= 1
              : activeSection === id;

          return (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className="relative flex flex-col items-center justify-center py-1 px-3 text-silver focus:outline-none min-h-[48px] min-w-[48px]"
              aria-label={`Scroll to ${t(key)}`}
            >
              {/* Active Dot Above Tab */}
              {isActive && (
                <motion.div
                  layoutId="activeMobileDot"
                  className="absolute top-0 w-1.5 h-1.5 bg-gold rounded-full shadow-[0_0_8px_#f59e0b]"
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}

              <Icon
                className={`w-5 h-5 transition-all duration-300 ${
                  isActive ? 'text-gold scale-110' : 'text-silver/60'
                }`}
              />
              <span
                className={`text-[9px] mt-1 font-inter tracking-wider ${
                  isActive ? 'text-gold font-semibold' : 'text-silver/50'
                }`}
              >
                {t(key)}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
