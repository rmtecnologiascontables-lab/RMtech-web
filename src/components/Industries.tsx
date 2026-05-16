import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Landmark, HeartPulse, Truck, ShoppingBag, Box, Factory, X, CheckCircle2, Zap } from 'lucide-react';

import { useLanguage } from '../context/LanguageContext';

interface SectorDetail {
  name: string;
  shortDesc: string;
  longDesc: string;
  features: string[];
  image: string;
  icon: React.ReactNode;
}

export default function Industries() {
  const { t } = useLanguage();
  const [selectedSector, setSelectedSector] = useState<SectorDetail | null>(null);

  const sectors: SectorDetail[] = [
    {
      name: t('FinTech', 'FinTech'),
      shortDesc: t(
        'Financial Technology. Secure, compliant platforms that handle high-volume transactions with precision.',
        'Tecnología Financiera. Plataformas seguras que manejan transacciones de alto volumen con precisión.'
      ),
      longDesc: t(
        'We engineer financial platforms that prioritize rock-solid security and regulatory compliance. Our Fintech solutions handle millions of transactions with sub-second latency while providing deep financial insights.',
        'Desarrollamos plataformas financieras que priorizan la seguridad sólida y el cumplimiento normativo. Nuestras soluciones Fintech manejan millones de transacciones con latencia de subsegundos mientras proporcionan información financiera profunda.'
      ),
      features: [
        t('PCI-DSS Compliance', 'Cumplimiento PCI-DSS'),
        t('Real-time ledgering', 'Contabilidad en tiempo real'),
        t('Fraud detection AI', 'IA de detección de fraude')
      ],
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200",
      icon: <Landmark className="text-brand-red" size={24} />,
    },
    {
      name: t('Healthcare', 'Salud'),
      shortDesc: t(
        'Medical Software. Data privacy and efficiency-focused solutions for modern healthcare providers.',
        'Software Médico. Soluciones enfocadas en la privacidad de datos y eficiencia para proveedores de salud.'
      ),
      longDesc: t(
        'Digitizing patient care with a focus on HIPAA-compliant data handling and clinical workflow optimization. We build bridges between medical devices, patient data, and diagnostic intelligence.',
        'Digitalización de la atención al paciente con un enfoque en el manejo de datos que cumple con HIPAA y la optimización del flujo de trabajo clínico. Construimos puentes entre dispositivos médicos, datos de pacientes e inteligencia diagnóstica.'
      ),
      features: [
        t('HIPAA / GDPR Ready', 'Listo para HIPAA / GDPR'),
        t('Telehealth engines', 'Motores de telemedicina'),
        t('EHR Interoperability', 'Interoperabilidad de HCE')
      ],
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200",
      icon: <HeartPulse className="text-brand-red" size={24} />,
    },
    {
      name: t('Logistics', 'Logística'),
      shortDesc: t(
        'Supply Chain Solutions. Real-time tracking and optimization for global movement of goods.',
        'Soluciones de Cadena de Suministro. Seguimiento en tiempo real y optimización para el movimiento global de bienes.'
      ),
      longDesc: t(
        'Eliminating supply chain blind spots with real-time tracking systems and route optimization algorithms. Our logistics tech helps you navigate complex global freight management with ease.',
        'Eliminando los puntos ciegos de la cadena de suministro con sistemas de seguimiento en tiempo real y algoritmos de optimización de rutas. Nuestra tecnología logística le ayuda a navegar la gestión compleja de carga global con facilidad.'
      ),
      features: [
        t('Fleet IoT monitoring', 'Monitoreo IoT de flota'),
        t('Route optimization', 'Optimización de rutas'),
        t('Warehouse automation', 'Automatización de almacenes')
      ],
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200",
      icon: <Truck className="text-brand-red" size={24} />,
    },
    {
      name: t('Retail & E-commerce', 'Retail y E-commerce'),
      shortDesc: t(
        'Omnichannel platforms designed to convert and retain customers in a competitive landscape.',
        'Plataformas omnicanal diseñadas para convertir y retener clientes en un paisaje competitivo.'
      ),
      longDesc: t(
        'Beyond simple storefronts: we build intelligent retail ecosystems that unify online and offline shopping experiences. We focus on conversion optimization, dynamic pricing, and deep customer loyalty.',
        'Más allá de simples escaparates: construimos ecosistemas de retail inteligentes que unifican las experiencias de compra online y offline. Nos enfocamos en la optimización de la conversión, precios dinámicos y lealtad profunda del cliente.'
      ),
      features: [
        t('Headless E-commerce', 'E-commerce Headless'),
        t('Inventory syncing', 'Sincronización de inventario'),
        t('AR shopping tools', 'Herramientas de compra RA')
      ],
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200",
      icon: <ShoppingBag className="text-brand-red" size={24} />,
    },
    {
      name: t('SaaS & Enterprise', 'SaaS y Empresas'),
      shortDesc: t(
        'Internal tools and customer-facing products built for scalability and user delight.',
        'Herramientas internas y productos para clientes construidos para escalabilidad y deleite del usuario.'
      ),
      longDesc: t(
        'We power the next generation of SaaS by building multi-tenant architectures that scale indefinitely. Our enterprise tools are designed to solve high-friction business problems through elegant, high-performance software.',
        'Impulsamos la próxima generación de SaaS construyendo arquitecturas multi-inquilino que escalan indefinidamente. Nuestras herramientas empresariales están diseñadas para resolver problemas de negocio de alta fricción mediante software elegante y de alto rendimiento.'
      ),
      features: [
        t('Multi-tenant security', 'Seguridad multi-inquilino'),
        t('Billing integrations', 'Integraciones de facturación'),
        t('Analytics dashboards', 'Tableros de analítica')
      ],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
      icon: <Box className="text-brand-red" size={24} />,
    },
    {
      name: t('Manufacturing', 'Manufactura'),
      shortDesc: t(
        'IoT and smart factory integrations that optimize production lines and resource allocation.',
        'Integraciones de IoT y fábricas inteligentes que optimizan las líneas de producción.'
      ),
      longDesc: t(
        'Bridging the physical and digital with Industry 4.0 integrations. We connect production line hardware with intelligent management software to predict maintenance needs and reduce resource waste.',
        'Uniendo lo físico y lo digital con integraciones de la Industria 4.0. Conectamos el hardware de la línea de producción con software de gestión inteligente para predecir necesidades de mantenimiento y reducir el desperdicio de recursos.'
      ),
      features: [
        t('Industrial IoT', 'IoT Industrial'),
        t('Predictive maintenance', 'Mantenimiento predictivo'),
        t('Digital twin sync', 'Sincronización Gemelo Digital')
      ],
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200",
      icon: <Factory className="text-brand-red" size={24} />,
    },
  ];

  return (
    <section id="industries" className="py-24 bg-brand-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            {t('Custom Solutions for Your', 'Soluciones Personalizadas para tu')} <br />
            <span className="text-brand-red">{t('Industry Sector.', 'Sector Industrial.')}</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            {t(
              'We adapt our core technologies to the specific challenges and regulatory requirements of your industry.',
              'Adaptamos nuestras tecnologías principales a los desafíos específicos y requisitos regulatorios de su industria.'
            )}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sectors.map((sector, idx) => (
            <motion.div
              key={sector.name}
              initial={{ opacity: 0, x: idx % 3 === 0 ? -100 : (idx % 3 === 2 ? 100 : 0), y: idx % 3 === 1 ? 50 : 0 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelectedSector(sector)}
              className="relative p-1 rounded-2xl bg-linear-to-b from-brand-border to-transparent hover:from-brand-red/50 transition-all group overflow-hidden border-2 border-transparent hover:border-brand-red/20 shadow-xl cursor-pointer"
            >
              <div className="bg-brand-surface rounded-xl p-8 h-full transition-transform group-hover:-translate-y-1">
                <div className="mb-6 flex items-center justify-between">
                  <div className="w-12 h-12 rounded-full bg-brand-dark/50 flex items-center justify-center border border-white/5 group-hover:bg-brand-red/10 transition-colors">
                    {sector.icon}
                  </div>
                  <span className="text-brand-red text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">{t('Expertise', 'Experiencia')}</span>
                </div>
                <h3 className="text-xl font-bold mb-4">{sector.name}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">{sector.shortDesc}</p>
                <div className="flex items-center gap-2 text-brand-red text-xs font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                  {t('View Vertical', 'Ver Vertical')}
                  <Zap size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Industry Sector Modal */}
        <AnimatePresence>
          {selectedSector && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedSector(null)}
                className="absolute inset-0 bg-black/90 backdrop-blur-xl"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 50 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-[2.5rem] bg-brand-surface border-4 border-white/10 shadow-[0_0_150px_rgba(158,26,42,0.3)] flex flex-col md:flex-row"
              >
                <button 
                  onClick={() => setSelectedSector(null)}
                  className="absolute top-6 right-6 z-30 w-12 h-12 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-brand-red transition-colors border border-white/10"
                >
                  <X size={24} />
                </button>

                <div className="w-full md:w-5/12 relative h-64 md:h-auto overflow-hidden">
                   <img 
                    src={selectedSector.image} 
                    alt={selectedSector.name}
                    className="w-full h-full object-cover"
                   />
                   <div className="absolute inset-0 bg-linear-to-t from-brand-surface via-transparent to-transparent md:bg-linear-to-r md:from-transparent md:via-transparent md:to-brand-surface" />
                   <div className="absolute bottom-8 left-8 p-4 backdrop-blur-md bg-black/40 border border-white/10 rounded-xl hidden md:block">
                      <div className="flex items-center gap-3">
                         <div className="w-2 h-2 rounded-full bg-brand-red animate-pulse" />
                         <span className="text-xs font-mono uppercase tracking-[0.2em] text-white/80">{selectedSector.name} {t('Intelligence', 'Inteligencia')}</span>
                      </div>
                   </div>
                </div>

                <div className="w-full md:w-7/12 p-10 md:p-16 overflow-y-auto custom-scrollbar">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-4 rounded-2xl bg-brand-red/10 border border-brand-red/20 shadow-xl shadow-brand-red/5">
                      {selectedSector.icon}
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-[0.3em] text-brand-red font-black mb-1 block">{t('Market Vertical', 'Vertical de Mercado')}</span>
                      <h3 className="text-4xl font-black">{selectedSector.name}</h3>
                    </div>
                  </div>
                  
                  <p className="text-slate-300 text-xl leading-relaxed mb-10 font-medium">
                    {selectedSector.longDesc}
                  </p>

                  <div className="space-y-6 mb-12">
                    <h4 className="text-xs uppercase tracking-[0.3em] text-brand-red font-black flex items-center gap-3">
                       <span className="w-8 h-[2px] bg-brand-red" />
                       {t('Operational Edge', 'Ventaja Operativa')}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {selectedSector.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 group hover:border-brand-red/30 transition-all hover:bg-white/[0.07]">
                          <CheckCircle2 size={22} className="text-brand-red shrink-0" />
                          <span className="text-base font-semibold text-slate-100">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-6">
                    <a 
                      href="#contact" 
                      onClick={() => setSelectedSector(null)}
                      className="btn-thick flex-1 inline-flex items-center justify-center gap-3 bg-brand-red hover:bg-brand-red-light text-white px-10 py-5 rounded-2xl font-black text-lg transition-all"
                    >
                      {t('Strategic Partnering', 'Asociación Estratégica')}
                      <Zap size={20} />
                    </a>
                    <button 
                       onClick={() => setSelectedSector(null)}
                       className="btn-thick flex-1 border-4 border-brand-border bg-brand-dark hover:bg-brand-dark/80 text-slate-300 px-10 py-5 rounded-2xl font-black text-lg transition-all"
                       style={{ boxShadow: '0 6px 0 rgba(35, 40, 51, 1)' }}
                    >
                       {t('Review Case Studies', 'Casos de Estudio')}
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <div className="mt-20 flex flex-wrap gap-6 justify-center">
          <button 
            className="btn-thick bg-brand-red hover:bg-brand-red-light text-white px-10 py-4 rounded-xl font-black text-lg transition-all shadow-lg"
            id="industries-explore-button"
          >
            {t('Explore Sectors', 'Explorar Sectores')}
          </button>
          <button 
            className="btn-thick border-4 border-brand-border bg-brand-surface/50 hover:bg-brand-surface text-slate-300 px-10 py-4 rounded-xl font-black text-lg transition-all"
            id="industries-demo-button"
            style={{ boxShadow: '0 6px 0 rgba(35, 40, 51, 1)' }}
          >
            {t('Request a Demo', 'Solicitar una Demo')}
          </button>
        </div>
      </div>
    </section>
  );
}

