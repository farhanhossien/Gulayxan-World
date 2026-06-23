'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Book, Heart, Bookmark, Sparkles, Feather, X } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function LibrarySection() {
  const t = useTranslations('Library');
  const [activeCategory, setActiveCategory] = useState<'romance' | 'travel' | 'poetry' | 'classics' | 'fantasy'>('romance');
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);

  // Rotating quotes timer (every 8s)
  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % 4);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleOpenBook = () => {
    setIsBookOpen(true);
    // Gold burst effect when fanning open the note
    setTimeout(() => {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#f59e0b', '#fbbf24', '#fef3c7']
      });
    }, 300);
  };

  const categories = [
    { key: 'romance', icon: Heart, color: 'text-rose-400' },
    { key: 'travel', icon: Sparkles, color: 'text-sky-400' },
    { key: 'poetry', icon: Feather, color: 'text-purple-400' },
    { key: 'classics', icon: Bookmark, color: 'text-amber-400' },
    { key: 'fantasy', icon: Book, color: 'text-indigo-400' }
  ] as const;

  // Book Recommendations Data
  const bookList = {
    romance: [
      { title: 'Pride and Prejudice', author: 'Jane Austen' },
      { title: 'Jane Eyre', author: 'Charlotte Brontë' },
      { title: 'Wuthering Heights', author: 'Emily Brontë' },
      { title: 'Romeo and Juliet', author: 'William Shakespeare' },
      { title: 'The Notebook', author: 'Nicholas Sparks' }
    ],
    travel: [
      { title: 'The Alchemist', author: 'Paulo Coelho' },
      { title: 'Eat, Pray, Love', author: 'Elizabeth Gilbert' },
      { title: 'On the Road', author: 'Jack Kerouac' },
      { title: 'Lands of Lost Borders', author: 'Kate Harris' },
      { title: 'Vagabonding', author: 'Rolf Potts' }
    ],
    poetry: [
      { title: 'Selected Poems', author: 'Emily Dickinson' },
      { title: 'Leaves of Grass', author: 'Walt Whitman' },
      { title: 'The Sun and Her Flowers', author: 'Rupi Kaur' },
      { title: 'Rubaiyat', author: 'Omar Khayyam' },
      { title: 'Odes', author: 'Pablo Neruda' }
    ],
    classics: [
      { title: 'Little Women', author: 'Louisa May Alcott' },
      { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
      { title: 'To Kill a Mockingbird', author: 'Harper Lee' },
      { title: 'War and Peace', author: 'Leo Tolstoy' },
      { title: 'The Odyssey', author: 'Homer' }
    ],
    fantasy: [
      { title: 'The Hobbit', author: 'J.R.R. Tolkien' },
      { title: 'Harry Potter', author: 'J.K. Rowling' },
      { title: 'The Chronicles of Narnia', author: 'C.S. Lewis' },
      { title: 'Alice in Wonderland', author: 'Lewis Carroll' },
      { title: 'The Name of the Wind', author: 'Patrick Rothfuss' }
    ]
  };

  return (
    <section className="relative w-full min-h-screen py-20 px-6 sm:px-12 flex flex-col justify-center items-center overflow-hidden z-10">
      
      {/* ================= LIBRARY MAGIC BACKGROUND ================= */}
      {/* Dark wood texture gradient */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-midnight via-[#120b08] to-midnight pointer-events-none z-[-2]" />
      
      {/* Amber radial spotlight glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[70vw] h-[70vh] bg-radial-gradient from-amber-900/20 via-transparent to-transparent rounded-full filter blur-[80px] pointer-events-none z-[-1]" />
      
      {/* Bottom Fireplace Glow */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-orange-950/30 to-transparent pointer-events-none z-[-1] animate-[fireplacePulse_5s_infinite_alternate]" />
      
      {/* Floating Library Dust motes */}
      <div className="absolute inset-0 pointer-events-none z-[-1]">
        <div className="absolute top-[10%] left-[20%] w-[2px] h-[2px] bg-gold/30 rounded-full animate-pulse" />
        <div className="absolute top-[60%] left-[10%] w-[3px] h-[3px] bg-gold/20 rounded-full animate-ping" />
        <div className="absolute top-[40%] right-[15%] w-[2px] h-[2px] bg-gold/40 rounded-full animate-pulse" />
        <div className="absolute bottom-[20%] right-[30%] w-[3px] h-[3px] bg-gold/15 rounded-full" />
      </div>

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
          className="font-inter text-xs sm:text-sm text-silver/60 tracking-widest uppercase"
        >
          {t('subtitle')}
        </motion.p>
      </div>

      {/* Category Folders & Recommendations Panel */}
      <div className="w-full max-w-4xl flex flex-col md:flex-row gap-8 items-stretch mb-12">
        {/* Left Side: Category Tabs */}
        <div className="flex md:flex-col flex-wrap md:flex-nowrap justify-center gap-3 w-full md:w-1/3">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.key;
            const CatIcon = cat.icon;
            
            return (
              <motion.button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                whileHover={{ x: 5 }}
                className={`flex items-center gap-3.5 px-5 py-3.5 rounded-xl border text-left font-inter font-semibold tracking-wider text-xs sm:text-sm transition-all duration-300 w-full sm:w-[calc(50%-6px)] md:w-full min-h-[48px] focus:outline-none ${
                  isActive
                    ? 'bg-[#1e130f] border-gold text-gold shadow-[0_0_15px_rgba(245,158,11,0.1)]'
                    : 'bg-midnight/40 border-gold/15 text-silver/60 hover:border-gold/45 hover:text-gold'
                }`}
              >
                <CatIcon className={`w-4 h-4 ${isActive ? 'text-gold' : 'text-silver/40'}`} />
                {t(`category${cat.key.charAt(0).toUpperCase() + cat.key.slice(1)}`)}
              </motion.button>
            );
          })}
        </div>

        {/* Right Side: Shelf Panel */}
        <div className="flex-grow w-full md:w-2/3 bg-[#130b08]/80 border border-gold/25 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative">
          
          {/* Wood Shelf Border Effect */}
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-t from-amber-900 to-amber-950 rounded-b-2xl border-t border-gold/15" />

          {/* Shelf Details */}
          <div>
            {/* Mood header */}
            <span className="text-[10px] font-inter font-bold tracking-widest text-gold/60 uppercase block mb-4">
              Mood: {t(`mood${activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}`)}
            </span>

            {/* List of recommended books */}
            <ul className="space-y-4 mb-8">
              {bookList[activeCategory].map((book, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="flex items-center justify-between border-b border-gold/10 pb-2.5 text-xs sm:text-sm"
                >
                  <span className="font-cormorant italic text-soft-white font-medium">
                    {book.title}
                  </span>
                  <span className="font-inter text-[10px] text-silver/50 tracking-wider uppercase">
                    {book.author}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Interactive Open Book Button */}
          <button
            onClick={handleOpenBook}
            className="w-full sm:w-fit bg-transparent hover:bg-gold border border-gold text-gold hover:text-midnight text-[11px] font-inter font-bold tracking-widest uppercase px-6 py-3 rounded-full transition-all duration-300 flex items-center justify-center gap-1.5 focus:outline-none min-h-[44px]"
          >
            <Feather className="w-4 h-4" />
            {t('openBookBtn')}
          </button>
        </div>
      </div>

      {/* Rotating Shelf Quote */}
      <div className="h-10 flex items-center justify-center text-center px-4 w-full max-w-xl">
        <AnimatePresence mode="wait">
          <motion.p
            key={quoteIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.8, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.6 }}
            className="font-cormorant italic text-sm sm:text-base text-gold/80"
          >
            &quot;{t.raw('quotes')[quoteIndex]}&quot;
          </motion.p>
        </AnimatePresence>
      </div>

      {/* ================= 3D BOOK OPENABLE OVERLAY ================= */}
      <AnimatePresence>
        {isBookOpen && (
          <div className="fixed inset-0 w-full h-full flex items-center justify-center z-50 p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBookOpen(false)}
              className="fixed inset-0 w-full h-full bg-midnight/90 backdrop-blur-md cursor-pointer z-[-1]"
            />

            {/* Book Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: -30 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotateY: 30 }}
              transition={{ type: 'spring', damping: 20 }}
              className="relative w-full max-w-xl bg-[#faf6f0] border-l-[12px] border-l-[#8b0000] border border-gold/40 rounded-r-xl overflow-hidden shadow-[0_20px_50px_rgba(245,158,11,0.25)] p-8 sm:p-10 flex flex-col"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsBookOpen(false)}
                className="absolute top-4 right-4 bg-midnight/5 border border-midnight/10 rounded-full p-2 text-midnight/60 hover:text-gold hover:border-gold transition-all duration-300 z-10 focus:outline-none min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Close book"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Decorative Book Ribbon */}
              <div className="absolute top-0 right-10 w-4 h-16 bg-[#8b0000] border-b-[6px] border-b-transparent shadow-md" />

              {/* Inside Book Note Content */}
              <div className="mt-6 flex-grow flex flex-col justify-between min-h-[280px]">
                <p className="font-handwritten text-[#2b2b48] text-base sm:text-lg leading-relaxed whitespace-pre-line tracking-wide">
                  {t('noteToGulayxan')}
                </p>
                
                {/* Book closing signature */}
                <div className="text-right font-cormorant italic text-gold text-sm mt-8 border-t border-gold/15 pt-4">
                  {t('closeBookBtn')}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        @keyframes fireplacePulse {
          0% { opacity: 0.2; }
          100% { opacity: 0.45; }
        }
      `}</style>
    </section>
  );
}
