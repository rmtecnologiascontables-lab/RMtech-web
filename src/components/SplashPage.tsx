import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Bot, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface SplashPageProps {
  onComplete: () => void;
  key?: string;
}

export default function SplashPage({ onComplete }: SplashPageProps) {
  const { t } = useLanguage();
  const [phase, setPhase] = useState<'reveal' | 'logo' | 'exit'>('reveal');
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    // Cinematic timing sequences
    const timer1 = setTimeout(() => setPhase('logo'), 1000);
    const timer2 = setTimeout(() => setPhase('exit'), 4500);
    const timer3 = setTimeout(() => onComplete(), 5800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden">
      {/* Dynamic Background */}
      <motion.div 
        className="absolute inset-0 opacity-40"
        animate={{ 
          background: [
            'radial-gradient(circle at 50% 50%, rgba(239, 68, 68, 0.1) 0%, transparent 70%)',
            'radial-gradient(circle at 60% 40%, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
            'radial-gradient(circle at 50% 50%, rgba(239, 68, 68, 0.1) 0%, transparent 70%)'
          ]
        }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      {/* Cinematic Particles */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-px h-px bg-white rounded-full bg-opacity-70"
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: Math.random() * window.innerHeight,
            opacity: 0,
            scale: 0
          }}
          animate={{ 
            opacity: [0, 0.5, 0],
            scale: [0, 1.5, 0],
            y: '-=100'
          }}
          transition={{ 
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 2
          }}
        />
      ))}

      <motion.div
        className="relative perspective-2000 preserve-3d"
        initial={{ scale: 0.7, opacity: 0, rotateX: 15 }}
        animate={{ 
          scale: phase === 'exit' ? 1.5 : 1, 
          opacity: phase === 'exit' ? 0 : 1,
          rotateX: phase === 'exit' ? -10 : 0
        }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="relative flex flex-col items-center">
          {/* Main Logo Container */}
          <motion.div
            initial={{ filter: 'brightness(0) blur(30px)' }}
            animate={{ filter: 'brightness(1.1) blur(0px)' }}
            transition={{ duration: 1.8, delay: 0.3 }}
            className="relative"
          >
            {!imageError ? (
              <img 
                src="https://ais-dev-jckytpbog3c2xhacd22cen-365918410066.us-east1.run.app/attachment/1778909579.173653000/blobstore/prod/makersuite/uploads/198c0c5ab209e53a05cb0c5a9a349edb9a5af181be3a069d83365a36ed394a99" 
                alt="RM Technologies Logo" 
                referrerPolicy="no-referrer"
                onError={() => {
                  setImageError(true);
                }}
                className="w-[85vw] max-w-[850px] h-auto drop-shadow-[0_0_100px_rgba(239,68,68,0.3)] object-contain"
              />
            ) : (
              <div className="flex flex-col items-center justify-center space-y-8">
                <div className="relative">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-10 bg-linear-to-tr from-brand-red to-blue-500 opacity-20 blur-2xl rounded-full"
                  />
                  <Bot size={180} className="text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)] relative z-10" />
                </div>
                <h1 className="text-7xl font-display font-black italic tracking-tighter text-white">
                  RM <span className="text-brand-red">TECH</span>
                </h1>
              </div>
            )}
            
            {/* Cinematic Glint Overlay (Additive) */}
            <motion.div 
              className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -skew-x-[45deg] pointer-events-none"
              initial={{ left: '-150%' }}
              animate={{ left: '200%' }}
              transition={{ duration: 2.5, delay: 1.2, ease: "easeInOut" }}
            />
          </motion.div>

          {/* Epic Subtitle Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: phase === 'exit' ? 0 : 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 2.2 }}
            className="mt-8 text-center"
          >
            <div className="flex flex-col items-center gap-4">
              <motion.div 
                className="h-[2px] bg-brand-red shadow-[0_0_15px_rgba(239,68,68,1)]"
                initial={{ width: 0 }}
                animate={{ width: 300 }}
                transition={{ duration: 1.5, delay: 2.5 }}
              />
              <span className="text-white font-display text-lg font-black tracking-[1.2em] italic uppercase">
                {t('Enterprise Intelligence', 'Inteligencia Empresarial')}
              </span>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Skip Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        whileHover={{ opacity: 0.8 }}
        onClick={onComplete}
        className="absolute bottom-10 right-10 text-white/50 text-[10px] uppercase tracking-widest border border-white/20 px-4 py-2 rounded-full backdrop-blur-sm transition-all"
      >
        {t('Skip Intro', 'Omitir Intro')}
      </motion.button>

      {/* Cinematic Fade Out */}
      <motion.div 
        className="absolute inset-0 bg-black pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === 'exit' ? 1 : 0 }}
        transition={{ duration: 1 }}
      />
    </div>
  );
}
