import { motion } from 'motion/react';
import { Mail, MessageCircle, MapPin } from 'lucide-react';

import { useLanguage } from '../context/LanguageContext';
import { FlipButton } from './ui/flip-button';

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-24 bg-brand-dark relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-brand-red/5 rounded-full blur-[140px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t('Let\'s Build Something', 'Construyamos Algo')} <br />
              <span className="text-gradient">{t('Great Together', 'Grande Juntos')}</span>
            </h2>
            
            <div className="space-y-10 mb-12">
              {/* Profile 1: Ana Elizabeth Reyna */}
              <div className="relative group">
                <div className="absolute -left-4 top-0 bottom-0 w-1 bg-brand-red scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-white mb-1">Ana Elizabeth Reyna</h3>
                  <p className="text-brand-red font-mono uppercase tracking-widest text-xs font-bold">
                    {t('Sales Manager — North America SE', 'Gerente de Ventas — Norteamérica SE')}
                  </p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <Mail className="text-brand-red/70" size={18} />
                    <p className="text-slate-400 text-sm">ana.er-sales@rmtechnologies.com</p>
                  </div>
                  <a 
                    href={`https://wa.me/14374774541?text=${encodeURIComponent(t('Hello, I would like to get more information about your technology services.', 'Hola, me gustaría obtener más información sobre sus servicios de tecnología.'))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 group/link hover:text-brand-red transition-colors"
                  >
                    <MessageCircle className="text-brand-red/70 group-hover/link:text-brand-red transition-colors" size={18} />
                    <p className="text-slate-400 text-sm group-hover/link:text-slate-200 transition-colors">+1 (437) 477 4541</p>
                  </a>
                </div>
              </div>

              {/* Profile 2: Mario Guerrero */}
              <div className="relative group">
                <div className="absolute -left-4 top-0 bottom-0 w-1 bg-brand-red scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-white mb-1">Mario Guerrero</h3>
                  <p className="text-brand-red font-mono uppercase tracking-widest text-xs font-bold">
                    {t('Sales — Mexico', 'Ventas — México')}
                  </p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <Mail className="text-brand-red/70" size={18} />
                    <p className="text-slate-400 text-sm">mario.g-sales@rmtechnologies.com</p>
                  </div>
                  <a 
                    href={`https://wa.me/5218451087416?text=${encodeURIComponent(t('Hello, I would like to get more information about your technology services.', 'Hola, me gustaría obtener más información sobre sus servicios de tecnología.'))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 group/link hover:text-brand-red transition-colors"
                  >
                    <MessageCircle className="text-brand-red/70 group-hover/link:text-brand-red transition-colors" size={18} />
                    <p className="text-slate-400 text-sm group-hover/link:text-slate-200 transition-colors">+52 1 845 108 7416</p>
                  </a>
                </div>
              </div>

              {/* HQ Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-brand-border">
                <div className="w-10 h-10 rounded-lg bg-brand-surface flex items-center justify-center border border-brand-border shrink-0">
                  <MapPin className="text-brand-red" size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">{t('Official Website', 'Sitio Web Oficial')}</h4>
                  <p className="text-slate-400 text-sm">www.rmtechnologies.com</p>
                </div>
              </div>
            </div>

            <p className="text-slate-400 max-w-md border-l-2 border-brand-red pl-4 italic">
              {t(
                'Engineering Intelligent Business Experiences',
                'Ingeniería de Experiencias de Negocios Inteligentes'
              )}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card p-8 md:p-10 card-3d border-2 border-white/5"
          >
            <form className="space-y-6" id="contact-form">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-slate-400 ml-1">{t('Name', 'Nombre')}</label>
                  <input 
                    type="text" 
                    id="name" 
                    placeholder={t('Enter your name', 'Ingresa tu nombre')}
                    className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-brand-red transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-slate-400 ml-1">{t('Email', 'Correo')}</label>
                  <input 
                    type="email" 
                    id="email" 
                    placeholder={t('Enter your email', 'Ingresa tu correo')}
                    className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-brand-red transition-colors"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-slate-400 ml-1">{t('Subject', 'Asunto')}</label>
                <select 
                  id="subject"
                  className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-red transition-colors appearance-none"
                >
                  <option>{t('Custom App Development', 'Desarrollo de Apps a Medida')}</option>
                  <option>{t('Architecture Consulting', 'Consultoría de Arquitectura')}</option>
                  <option>{t('Maintenance & Support', 'Mantenimiento y Soporte')}</option>
                  <option>{t('Other Inquiry', 'Otra Consulta')}</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-400 ml-1">{t('Message', 'Mensaje')}</label>
                <textarea 
                  id="message" 
                  rows={4}
                  placeholder={t('Tell us about your project', 'Cuéntanos sobre tu proyecto')}
                  className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-brand-red transition-colors resize-none"
                />
              </div>

              <div className="flex justify-center pt-2">
                <FlipButton 
                  text1={t('Message Sent!', '¡Mensaje Enviado!')} 
                  text2={t('Send Message', 'Enviar Mensaje')} 
                  className="max-w-none"
                />
              </div>
            </form>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 rounded-2xl border border-brand-border overflow-hidden h-80 relative group card-3d"
        >
           <img 
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200" 
            alt="Map Hub" 
            className="w-full h-full object-cover filter brightness-50 contrast-125 saturate-50 group-hover:scale-105 transition-transform duration-1000"
           />
           <div className="absolute inset-0 bg-brand-dark/40" />
           <div className="absolute inset-0">
              <div className="absolute left-[14%] md:left-[19%] top-[55%] -translate-x-1/2 -translate-y-1/2">
                 <div className="relative">
                    <div className="w-12 h-12 bg-brand-red rounded-full flex items-center justify-center animate-pulse shadow-[0_0_30px_rgba(158,26,42,1)]">
                       <MapPin className="text-white" size={24} />
                    </div>
                    <div className="absolute -inset-12 border border-brand-red/30 rounded-full animate-ping" />
                 </div>
              </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
}
