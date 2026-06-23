'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { motion } from 'framer-motion';

export default function LanguageToggle() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const handleLanguageChange = (newLocale: string) => {
    if (newLocale === locale) return;
    
    // Save to localStorage
    localStorage.setItem('gulayxan-lang', newLocale);

    // Replace the first locale section of the pathname (e.g. /uz/profile -> /en/profile)
    const segments = pathname.split('/');
    segments[1] = newLocale;
    const newPath = segments.join('/');

    // Push new path
    router.push(newPath);
  };

  return (
    <div className="relative flex items-center bg-midnight/60 backdrop-blur-md border border-gold/30 rounded-full p-1 z-50">
      <div className="relative flex gap-1 text-[11px] font-inter font-semibold tracking-wider uppercase">
        {['uz', 'en'].map((lang) => {
          const isActive = locale === lang;
          return (
            <button
              key={lang}
              onClick={() => handleLanguageChange(lang)}
              className={`relative px-3 py-1.5 rounded-full transition-colors duration-300 ${
                isActive ? 'text-midnight font-bold' : 'text-silver hover:text-gold'
              }`}
              aria-label={`Switch to ${lang}`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeLocaleBg"
                  className="absolute inset-0 bg-gold rounded-full z-[-1]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              {lang}
            </button>
          );
        })}
      </div>
    </div>
  );
}
