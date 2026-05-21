import { motion } from 'motion/react';
import { TeamShuffleCards } from './ui/testimonial-cards';

import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  const timeline = [
    { year: t('2010', '2010'), title: t('Founded', 'Fundada'), desc: t('RM Technologies started as a small team dedicated to enterprise platform architecture.', 'RM Technologies comenzó como un pequeño equipo dedicado a la arquitectura de plataformas empresariales.') },
    { year: t('2015', '2015'), title: t('Global Shift', 'Salto Global'), desc: t('Launched our first cross-continental logistics management platform.', 'Lanzamos nuestra primera plataforma de gestión logística transcontinental.') },
    { year: t('2020', '2020'), title: t('New Horizons', 'Nuevos Horizontes'), desc: t('Expansion to our current HQ and integration of AI-driven development workflows.', 'Expansión a nuestra sede actual e integración de flujos de trabajo de desarrollo impulsados por IA.') },
    { year: t('Today', 'Hoy'), title: t('Innovation Lead', 'Líder en Innovación'), desc: t('Leading the market with adaptive applications for Fortune 500 companies.', 'Liderando el mercado con aplicaciones adaptables para empresas Fortune 500.') },
  ];

  return (
    <section id="about" className="py-24 bg-brand-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              {t('Our Story:', 'Nuestra Historia:')} <br />
              <span className="text-gradient">{t('Innovation at Every', 'Innovación en Cada')}</span> <br />
              <span className="text-brand-red">{t('Step.', 'Paso.')}</span>
            </h2>
            <div className="space-y-6 text-slate-400 text-lg">
              <p>
                {t(
                  'At RM Technologies, our mission is to redefine what\'s possible through innovation. We build secure, scalable solutions that empower businesses to thrive in a digital-first world.',
                  'En RM Technologies, nuestra misión es redefinir lo que es posible a través de la innovación. Construimos soluciones seguras y escalables que permiten a las empresas prosperar en un mundo digitalmente prioritario.'
                )}
              </p>
            </div>
            
            <div className="mt-10 flex gap-6">
              <a href="#contact" className="btn-thick bg-brand-red hover:bg-brand-red-light text-white px-8 py-3 rounded-xl font-bold text-lg transition-all">{t('Book a Meeting', 'Agendar Cita')}</a>
              <button className="btn-thick border-4 border-brand-border bg-brand-dark hover:bg-brand-dark/80 text-slate-300 px-8 py-3 rounded-xl font-bold text-lg transition-all" style={{ boxShadow: '0 6px 0 rgba(35, 40, 51, 1)' }}>{t('Meet the Team', 'Conocer al Equipo')}</button>
            </div>
          </motion.div>

          {/* Timeline Visual */}
          <div className="relative pt-8">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-brand-border md:left-1/2" />
            
            <div className="space-y-12">
              {timeline.map((item, idx) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative flex items-center gap-8 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-brand-red -translate-x-1/2 border-4 border-brand-surface z-10 shadow-[0_0_15px_rgba(158,26,42,0.8)]" />
                  
                  <div className={`flex-1 ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'} ml-10 md:ml-0`}>
                    <div className="text-brand-red font-display font-black text-2xl mb-1">{item.year}</div>
                    <h4 className="text-white font-bold mb-2">{item.title}</h4>
                    <p className="text-slate-400 text-sm max-w-xs ml-0 md:mx-auto md:mr-0 inline-block">{item.desc}</p>
                  </div>
                  <div className="hidden md:block flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mt-20">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-white mb-4">{t('Meet Our Experts', 'Conoce a Nuestros Expertos')}</h3>
            <p className="text-slate-400 max-w-2xl mx-auto italic border-b-2 border-brand-red pb-4 inline-block">
              {t('A team of dedicated professionals building the future of enterprise technology.', 'Un equipo de profesionales dedicados construyendo el futuro de la tecnología empresarial.')}
            </p>
          </div>
          
          <div className="flex justify-center">
            <TeamShuffleCards />
          </div>
        </div>
      </div>
    </section>
  );
}
