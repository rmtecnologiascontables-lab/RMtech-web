import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

import { useLanguage } from '../context/LanguageContext';
import { MetallicSpotlightText } from './ui/metallic-spotlight-text';
import TextCursorProximity from './ui/text-cursor-proximity';

export default function Hero() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  const headingStyles = {
    transform: { from: "scale(1)", to: "scale(1.2)" },
    color: { from: "#FFFFFF", to: "#9e1a2a" }
  };

  const paragraphStyles = {
    transform: { from: "scale(1)", to: "scale(1.1)" },
    color: { from: "#94a3b8", to: "#FFFFFF" }
  };

  return (
    <section 
      id="home" 
      ref={containerRef}
      className="min-h-screen pt-20 overflow-hidden relative flex items-center justify-center cursor-default"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 -z-30">
        <img 
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2072" 
          alt="Background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-linear-to-b from-brand-dark/90 via-brand-dark/70 to-brand-dark opacity-80" />
      </div>

      {/* Giant Background Text */}
      <div className="bg-text-giant">
        <MetallicSpotlightText 
          text="RM TECHNOLOGIES" 
          className="p-0 overflow-visible"
          textClassName="text-[17vw] leading-none select-none"
          spotlightRadius={500}
        />
      </div>

      {/* Background Glow */}
      <div className="absolute top-0 -left-20 w-[800px] h-[800px] bg-brand-red/10 rounded-full blur-[160px] -z-20 opacity-50" />
      <div className="absolute bottom-0 -right-20 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-[160px] -z-20 opacity-50" />

      <div className="w-full max-w-[1800px] mx-auto px-6 lg:px-16 py-20">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-red/10 border border-brand-red/20 text-brand-red text-sm font-bold mb-10 tracking-wide uppercase">
              <Sparkles size={16} />
              <span>{t('Next-Gen Enterprise Solutions', 'Soluciones Empresariales de Próxima Generación')}</span>
            </div>
            
            <h1 className="text-5xl md:text-[96px] font-display font-black leading-[0.9] mb-10 tracking-tighter italic text-white flex flex-col items-start gap-1">
              <TextCursorProximity
                label={t('Custom', 'Aplicaciones')}
                containerRef={containerRef}
                styles={headingStyles}
                radius={80}
              />
              <TextCursorProximity
                label={t('Applications', 'Hechas')}
                containerRef={containerRef}
                styles={headingStyles}
                radius={80}
              />
              <span className="text-gradient">
                <TextCursorProximity
                  label={t('Built Around', 'Exactamente Para')}
                  containerRef={containerRef}
                  styles={{
                    ...headingStyles,
                    color: { from: "#ffffff", to: "#9e1a2a" }
                  }}
                  radius={80}
                />
              </span>
              <span className="text-brand-red">
                <TextCursorProximity
                  label={t('Your Business.', 'Tu Negocio.')}
                  containerRef={containerRef}
                  styles={{
                    ...headingStyles,
                    color: { from: "#9e1a2a", to: "#ffffff" }
                  }}
                  radius={80}
                />
              </span>
            </h1>

            <div className="text-xl text-slate-400 max-w-2xl mb-14 leading-relaxed font-light">
              <TextCursorProximity
                label={t(
                  'We develop scalable, secure, and editable applications that adapt to your workflow — not the other way around.',
                  'Desarrollamos aplicaciones escalables, seguras y editables que se adaptan a tu flujo de trabajo — no al revés.'
                )}
                containerRef={containerRef}
                styles={paragraphStyles}
                radius={50}
              />
            </div>

            <div className="flex flex-wrap gap-6 perspective-2000">
              <a 
                href="#solutions"
                className="btn-thick bg-brand-red hover:bg-brand-red-light text-white px-10 py-5 rounded-2xl text-xl font-extrabold transition-all shadow-2xl flex items-center gap-3 group preserve-3d"
                id="hero-explore-button"
              >
                <span className="depth-3d">{t('Explore Solutions', 'Explorar Soluciones')}</span>
                <ArrowRight size={24} className="depth-3d group-hover:translate-x-2 transition-transform" />
              </a>
              <button 
                className="btn-thick border-4 border-brand-border bg-brand-surface/50 hover:bg-brand-surface text-slate-300 px-10 py-5 rounded-2xl text-xl font-extrabold transition-all shadow-xl preserve-3d"
                id="hero-consult-button"
                style={{ boxShadow: '0 6px 0 rgba(35, 40, 51, 1)' }}
              >
                <span className="depth-3d">{t('Schedule a Consultation', 'Agendar una Consulta')}</span>
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:ml-20 perspective-2000 preserve-3d"
          >
            {/* Logo Backdrop */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.15, scale: 1 }}
              transition={{ duration: 2, delay: 0.5 }}
              className="absolute -top-20 -left-20 w-[140%] aspect-video -z-10 pointer-events-none blur-sm sm:blur-none"
            >
              <img 
                src="https://ais-dev-jckytpbog3c2xhacd22cen-365918410066.us-east1.run.app/attachment/1778909579.173653000/blobstore/prod/makersuite/uploads/198c0c5ab209e53a05cb0c5a9a349edb9a5af181be3a069d83365a36ed394a99" 
                alt="RM Technologies" 
                className="w-full h-full object-contain filter brightness-150 saturate-50"
              />
            </motion.div>

            {/* Desktop Workspace Background */}
            <div className="absolute -inset-10 lg:-inset-20 bg-brand-surface/20 rounded-[3rem] blur-2xl -z-10" />
            
            {/* Secondary Desktop Monitor (Background Layer) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.4, scale: 1.1 }}
              transition={{ delay: 0.4, duration: 1.5 }}
              className="absolute -top-40 -right-20 w-[130%] aspect-[16/9] bg-[#12141a] rounded-[3rem] border-[12px] border-[#2d313d] shadow-[0_100px_200px_-50px_rgba(0,0,0,0.8)] -z-30 opacity-40 card-3d hidden xl:block preserve-3d"
              style={{ transform: 'translateZ(-100px)' }}
            >
               <img 
                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1600" 
                alt="Secondary Monitor" 
                className="w-full h-full object-cover opacity-30 rounded-[2.5rem]"
              />
               <div className="absolute inset-0 bg-linear-to-t from-brand-dark via-transparent to-transparent z-10" />
            </motion.div>

            {/* iMac / Monitor Mockup Simulation (The Tablet) */}
            <div className="relative z-10 p-2 md:p-4 bg-[#1a1c23] rounded-[2rem] md:rounded-[3rem] border-[6px] md:border-[10px] border-[#2d313d] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.9)] group card-3d preserve-3d" style={{ transform: 'translateZ(0px)' }}>
               <div className="aspect-[16/10] rounded-xl md:rounded-[2rem] relative border border-white/5 preserve-3d">
                  <motion.img 
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1400" 
                    alt="RM Technologies Dashboard" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 depth-3d rounded-xl md:rounded-[2rem]"
                  />
                  {/* Dashboard overlay */}
                  <div className="absolute inset-0 bg-linear-to-tr from-brand-dark/40 via-transparent to-white/5 pointer-events-none z-10" />
                  
                  {/* Floating elements inside the monitor */}
                  <div className="absolute top-4 md:top-8 right-4 md:right-8 flex gap-3 z-20 preserve-3d">
                    <motion.div 
                       className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-brand-red/90 backdrop-blur-md border border-white/20 shadow-xl flex items-center justify-center depth-inner"
                       animate={{ y: [0, -10, 0] }}
                       transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    >
                       <Sparkles size={20} className="text-white" />
                    </motion.div>
                    <motion.div 
                       className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-blue-500/90 backdrop-blur-md border border-white/20 shadow-xl depth-inner"
                       animate={{ y: [0, 10, 0] }}
                       transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    />
                  </div>
               </div>
               {/* Monitor Base Simulation */}
               <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-48 h-2 bg-[#2d313d]/60 blur-md rounded-full shadow-[0_0_20px_rgba(0,0,0,1)]" />
            </div>

            {/* Mobile Mockup Simulation */}
            <motion.div
              initial={{ y: 80, x: -30, opacity: 0 }}
              animate={{ y: 0, x: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="absolute -bottom-10 md:-bottom-20 -left-6 md:-left-20 w-40 md:w-64 aspect-[9/19] p-2 md:p-3.5 bg-[#0c0d12] rounded-[2rem] md:rounded-[3.5rem] border-[4px] md:border-[8px] border-[#2d313d] shadow-[0_30px_60px_-10px_rgba(0,0,0,0.8)] z-20 hidden sm:block card-3d preserve-3d"
              style={{ transform: 'translateZ(100px)' }}
            >
              <div className="w-full h-full rounded-[1.8rem] md:rounded-[3rem] relative border border-white/10 ring-1 ring-white/5 preserve-3d">
                <img 
                  src="https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?auto=format&fit=crop&q=80&w=600" 
                  alt="RM Technologies Mobile" 
                  className="w-full h-full object-cover depth-3d scale-110 rounded-[1.6rem] md:rounded-[2.8rem]"
                />
                <div className="absolute top-0 inset-x-0 h-4 md:h-8 bg-black/80 backdrop-blur-sm flex justify-center items-center z-10">
                  <div className="w-10 md:w-20 h-1 md:h-1.5 bg-[#1a1c23] rounded-full" />
                </div>
              </div>
            </motion.div>

            {/* Floating Star Element */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-10 -right-10 text-white/5 pointer-events-none hidden lg:block"
            >
              <Sparkles size={160} strokeWidth={0.5} />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
