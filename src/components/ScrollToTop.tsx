import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show immediately if scrolled down slightly to allow easy navigation
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 15 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[#441118]/90 hover:bg-[#5c1621]/95 text-white pl-4.5 pr-2.5 py-1.5 rounded-xl text-[12px] font-sans font-bold shadow-[0_12px_24px_rgba(0,0,0,0.5)] border border-brand-red/20 active:scale-95 transition-all duration-300 cursor-pointer select-none"
          aria-label="Volver arriba"
          id="scroll-to-top-button"
        >
          <span>Back to Top</span>
          <div className="bg-[#9e1a2a] w-6 h-6 rounded-full flex items-center justify-center text-white shadow-inner">
            <ArrowUp size={12} strokeWidth={3} />
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
