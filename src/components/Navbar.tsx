import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Languages } from 'lucide-react';
import { useState, useEffect } from 'react';

import { useLanguage } from '../context/LanguageContext';
import { MetallicSpotlightText } from './ui/metallic-spotlight-text';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isAtTop, setIsAtTop] = useState(true);
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const atTop = currentScrollY < 10;
      setIsAtTop(atTop);
      
      // Always show at top, otherwise follow visibility state
      if (atTop) {
        setIsVisible(true);
      } else if (!isVisible && !isOpen) {
        // Keep hidden if we scrolled down and menu is closed
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isVisible, isOpen]);

  // Reset visibility after a short delay when clicking a link
  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Invisible Trigger Zone at the very top - larger target when not at top */}
      <div 
        className={`fixed top-0 left-0 right-0 z-[60] bg-transparent pointer-events-auto transition-all ${isAtTop ? 'h-0' : 'h-4'}`}
        onMouseEnter={() => setIsVisible(true)}
      />

      <AnimatePresence>
        {(isVisible || isOpen || isAtTop) && (
          <motion.nav 
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            onMouseLeave={() => {
              if (!isAtTop && !isOpen) {
                setIsVisible(false);
              }
            }}
            className="fixed top-0 left-0 right-0 z-50 bg-brand-dark/90 backdrop-blur-2xl border-b border-brand-border h-20 flex items-center shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <a href="#home" className="flex items-center gap-3 perspective-1000 group scale-[1.05]" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); handleLinkClick(); }}>
                    <img 
                      src="https://ais-dev-jckytpbog3c2xhacd22cen-365918410066.us-east1.run.app/attachment/1778909579.173653000/blobstore/prod/makersuite/uploads/198c0c5ab209e53a05cb0c5a9a349edb9a5af181be3a069d83365a36ed394a99" 
                      alt="Logo" 
                      className="h-8 w-auto filter brightness-125"
                    />
                    <MetallicSpotlightText 
                      text="RM TECHNOLOGIES" 
                      className="py-0 hidden sm:block"
                      textClassName="text-xl leading-none"
                      spotlightRadius={150}
                    />
                  </a>
                </div>
                
                <div className="hidden md:flex items-center space-x-6">
                  <div className="flex items-center bg-brand-surface rounded-full p-1 border border-brand-border mr-4">
                    <button 
                      onClick={() => setLang('EN')}
                      className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${lang === 'EN' ? 'bg-brand-red text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
                    >
                      EN
                    </button>
                    <button 
                      onClick={() => setLang('ES')}
                      className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${lang === 'ES' ? 'bg-brand-red text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
                    >
                      ES
                    </button>
                  </div>

                  {navItems(t).map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
                      id={`nav-item-${item.href.replace('#', '')}`}
                    >
                      {item.name}
                    </a>
                  ))}
                  <a 
                    href="#contact"
                    className="card-3d bg-brand-red hover:bg-brand-red-light text-white px-6 py-2.5 rounded-lg text-sm font-bold transition-all shadow-xl shadow-brand-red/20 active:scale-95"
                    id="nav-book-button"
                  >
                    {lang === 'EN' ? 'Book a Meeting' : 'Agendar Cita'}
                  </a>
                </div>

                <div className="md:hidden flex items-center gap-4">
                  <button 
                    onClick={() => setLang(lang === 'EN' ? 'ES' : 'EN')}
                    className="text-slate-400 hover:text-white p-2 border border-brand-border rounded-lg"
                  >
                    <Languages size={20} />
                  </button>
                  <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="text-slate-400 hover:text-white p-2"
                    id="mobile-menu-toggle"
                  >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-20 left-0 right-0 md:hidden bg-brand-surface border-b border-brand-border"
                id="mobile-menu"
              >
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                  {navItems(t).map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="block px-3 py-4 text-base font-medium text-slate-400 hover:text-white hover:bg-brand-dark rounded-md"
                      onClick={handleLinkClick}
                    >
                      {item.name}
                    </a>
                  ))}
                  <div className="px-3 py-4">
                    <a 
                      href="#contact"
                      className="block text-center w-full bg-brand-red hover:bg-brand-red-light text-white px-6 py-3 rounded-lg text-sm font-bold transition-all"
                      onClick={handleLinkClick}
                    >
                      {lang === 'EN' ? 'Book a Meeting' : 'Agendar Cita'}
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

const navItems = (t: any) => [
  { name: t('Solutions', 'Soluciones'), href: '#solutions' },
  { name: t('Services', 'Servicios'), href: '#services' },
  { name: t('Industries', 'Industrias'), href: '#industries' },
  { name: t('About Us', 'Nosotros'), href: '#about' },
  { name: t('Contact', 'Contacto'), href: '#contact' },
];
