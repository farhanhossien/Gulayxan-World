'use client';

import { motion } from 'framer-motion';

interface GulayxanNameProps {
  className?: string;
  glow?: boolean;
  spaced?: boolean;
}

export default function GulayxanName({ className = '', glow = true, spaced = false }: GulayxanNameProps) {
  // Split name to animate letter by letter
  const nameStr = spaced ? "G u l a y x a n" : "Gulayxan";
  const letters = Array.from(nameStr);

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2
      }
    }
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 100
      }
    },
    hidden: {
      opacity: 0,
      y: 15
    }
  };

  return (
    <motion.span
      className={`inline-block font-playfair italic font-normal text-gold ${className}`}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      style={{
        letterSpacing: spaced ? '0.15em' : '0.05em',
        textShadow: glow ? '0 0 20px rgba(245,158,11,0.45)' : 'none'
      }}
    >
      {letters.map((letter, idx) => (
        <motion.span
          key={idx}
          variants={child}
          className="inline-block"
          style={{ whiteSpace: letter === ' ' ? 'pre' : 'normal' }}
        >
          {letter}
        </motion.span>
      ))}
    </motion.span>
  );
}
