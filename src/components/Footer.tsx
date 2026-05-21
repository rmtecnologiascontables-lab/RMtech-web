import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-brand-dark border-t border-brand-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-4 mb-6">
              <img 
                src="https://ais-dev-jckytpbog3c2xhacd22cen-365918410066.us-east1.run.app/attachment/1778909579.173653000/blobstore/prod/makersuite/uploads/198c0c5ab209e53a05cb0c5a9a349edb9a5af181be3a069d83365a36ed394a99" 
                alt="Logo" 
                className="h-10 w-auto filter brightness-125"
              />
              <span className="text-2xl metallic-logo">
                RM <span className="text-brand-red">TECHNOLOGIES</span>
              </span>
            </div>
            <p className="text-slate-400 max-w-sm mb-6 leading-relaxed">
              {t(
                'We specialize in custom application development, crafting scalable, secure, and adaptable solutions tailored to streamline your workflow and future-proof technology.',
                'Nos especializamos en el desarrollo de aplicaciones personalizadas, creando soluciones escalables, seguras y adaptables diseñadas para optimizar su flujo de trabajo.'
              )}
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Github, Instagram].map((Icon, idx) => (
                <a 
                  key={idx} 
                  href="#" 
                  className="w-10 h-10 rounded-lg bg-brand-surface border border-brand-border flex items-center justify-center text-slate-400 hover:text-white hover:border-brand-red transition-all"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">{t('Quick Links', 'Enlaces Rápidos')}</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#home" className="hover:text-brand-red transition-colors">{t('Solutions', 'Soluciones')}</a></li>
              <li><a href="#services" className="hover:text-brand-red transition-colors">{t('Services', 'Servicios')}</a></li>
              <li><a href="#industries" className="hover:text-brand-red transition-colors">{t('Industries', 'Industrias')}</a></li>
              <li><a href="#about" className="hover:text-brand-red transition-colors">{t('About Us', 'Nosotros')}</a></li>
              <li><a href="#contact" className="hover:text-brand-red transition-colors">{t('Contact', 'Contacto')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">{t('Resources', 'Recursos')}</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-brand-red transition-colors">{t('Documentation', 'Documentación')}</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">{t('API Reference', 'Referencia API')}</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">{t('Support Center', 'Centro de Soporte')}</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">{t('Case Studies', 'Casos de Éxito')}</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">{t('Whitepapers', 'Libros Blancos')}</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-brand-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2026 RM Technologies Inc. {t('All rights reserved.', 'Todos los derechos reservados.')}</p>
          <div className="flex gap-8">
             <a href="#" className="hover:text-white transition-colors">{t('Privacy Policy', 'Política de Privacidad')}</a>
             <a href="#" className="hover:text-white transition-colors">{t('Terms of Service', 'Términos de Servicio')}</a>
             <a href="#" className="hover:text-white transition-colors">{t('Security', 'Seguridad')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
