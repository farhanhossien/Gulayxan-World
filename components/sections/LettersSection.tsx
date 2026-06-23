'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import EnvelopeCard from '../ui/EnvelopeCard';
import { MailOpen } from 'lucide-react';

export default function LettersSection() {
  const t = useTranslations('Letters');

  // Envelopes data mapping keys to their specific colors and titles
  const envelopes = [
    { key: 'letter1', color: 'white', delay: 0 },
    { key: 'letter2', color: 'cream', delay: 0.15 },
    { key: 'letter3', color: 'gold', delay: 0.3 },
    { key: 'letter4', color: 'lavender', delay: 0.45 },
    { key: 'letter5', color: 'dusty-rose', delay: 0.6 }
  ] as const;

  return (
    <section className="relative w-full min-h-screen py-20 px-6 sm:px-12 flex flex-col justify-center items-center overflow-hidden z-10 select-none bg-midnight/35">
      
      {/* Background radial highlight */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-midnight/20 via-[#100720]/30 to-midnight/20 pointer-events-none z-[-2]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vh] bg-radial-gradient from-aurora-purple/10 to-transparent rounded-full filter blur-[100px] pointer-events-none z-[-1]" />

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
          <MailOpen className="w-4 h-4 text-gold animate-bounce" />
          {t('subtitle')}
        </motion.p>
      </div>

      {/* Grid container holding the floating envelopes */}
      <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-items-center items-center px-4">
        {envelopes.map((env, index) => (
          <motion.div
            key={env.key}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: env.delay, type: 'spring' }}
            className={index === 4 ? 'sm:col-span-2 md:col-span-1' : ''}
          >
            <motion.div
              animate={{
                y: [0, index % 2 === 0 ? -12 : -18, 0],
                rotate: [0, index % 2 === 0 ? 1 : -1.5, 0]
              }}
              transition={{
                duration: index % 2 === 0 ? 5 : 6.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: index * 0.3
              }}
            >
              <EnvelopeCard
                color={env.color}
                title={t(`${env.key}Title`)}
                content={t(`${env.key}Content`)}
              />
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
