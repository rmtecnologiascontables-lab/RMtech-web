import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, LayoutGrid, Cloud, X, Check, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import ThreeBackground from './ThreeBackground';

export default function Hero() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      id: 'erp',
      title: t('Enterprise ERP', 'ERP Empresarial'),
      description: t(
        'Centralized management systems designed to unify your departments and automate complex workflows.',
        'Sistemas de gestión centralizados diseñados para unificar sus departamentos y automatizar flujos de trabajo complejos.'
      ),
      icon: <Database className="text-[#9e1a2a]" size={24} />,
      image: '/src/assets/images/enterprise_erp_1779319202827.png',
      details: t(
        'Unify finance, human resources, inventory, operations, and sales under a single source of truth. Our custom-designed ERP platforms eliminate communication siloes, reduce manual errors, and provide high-fidelity, real-time reporting. Seamlessly scale operations with optimized database structures and clean automated pipelines tailored for your exact operational bottlenecks.',
        'Unifique finanzas, recursos humanos, inventario, operaciones y ventas bajo una sola fuente de verdad. Nuestras plataformas ERP diseñadas a medida eliminan los silos de comunicación, reducen los errores manuales y proporcionan informes en tiempo real de alta fidelidad. Escale sus operaciones sin problemas con estructuras de bases de datos optimizadas y canales automatizados limpios adaptados a sus cuellos de botella específicos.'
      ),
      bullets: [
        t('Real-time Inventory & Audits', 'Control de Inventario y Auditorías en Tiempo Real'),
        t('Automated Billing & Ledger', 'Facturación y Contabilidad Automatizada'),
        t('Enterprise Roles & Governance Modules', 'Módulos de Gobernanza y Roles Empresariales'),
        t('Custom Cross-Department Pipelines', 'Canales Personalizados entre Departamentos')
      ]
    },
    {
      id: 'crm',
      title: t('Custom CRM Portals', 'Portales CRM Personalizados'),
      description: t(
        'Bespoke client management platforms that prioritize relationship depth and sales automation.',
        'Plataformas de gestión de clientes a medida que priorizan la profundidad de la relación y la automatización de ventas.'
      ),
      icon: <LayoutGrid className="text-[#9e1a2a]" size={24} />,
      image: '/src/assets/images/custom_crm_1779319219909.png',
      details: t(
        'Stop wrestling with rigid off-the-shelf CRM tools. Our custom CRM portals are designed to reflect your exact sales cycle and customer communication patterns. Track interaction history, automate routine follow-ups, and integrate secure customer portals so clients can download invoices, manage projects, or access support seamlessly. Built with high-security parameters to keep client data safe.',
        'Deje de luchar con herramientas CRM prediseñadas y rígidas. Nuestros portales CRM personalizados están diseñados para reflejar exactamente su ciclo de ventas y patrones de comunicación con los clientes. Realice un seguimiento del historial de interacción, automatice los seguimientos de rutina e integre portales de clientes seguros para que puedan descargar facturas, gestionar proyectos o acceder a soporte sin problemas. Construido con altos parámetros de seguridad para mantener seguros los datos de sus clientes.'
      ),
      bullets: [
        t('Interactive Sales Funnels', 'Embudos de Venta Interactivos'),
        t('Secure Client Self-Service Panels', 'Paneles de Autoservicio Seguros para Clientes'),
        t('AI-Powered Customer Activity Analytics', 'Análisis de Actividad de Clientes asistidos por IA'),
        t('Omnichannel Messaging Sync', 'Sincronización de Mensajería Omnicanal')
      ]
    },
    {
      id: 'cloud',
      title: t('Cloud Infrastructure', 'Infraestructura en la Nube'),
      description: t(
        'Scalable cloud architectures built for 99.9% uptime and global low-latency performance.',
        'Arquitecturas de nube escalables creadas para un tiempo de actividad del 99,9 % y un rendimiento global de baja latencia.'
      ),
      icon: <Cloud className="text-[#9e1a2a]" size={24} />,
      image: '/src/assets/images/cloud_infrastructure_1779319239265.png',
      details: t(
        'Architect resilient cloud environments optimized for maximum computing efficiency and enterprise-grade data protection. We engineer auto-resolving, secure load balancers, multi-region cloud setups, and lightning-fast database caching layers. Every deployment is managed with code to enable rapid replication, proactive security firewalls, and reliable daily backup systems.',
        'Diseñe entornos de nube resilientes optimizados para la máxima eficiencia informática y protección de datos de nivel empresarial. Diseñamos balanceadores de carga seguros y de resolución automática, configuraciones de nube de múltiples regiones y capas de caché de bases de datos ultrarrápidas. Cada implementación se gestiona con código para permitir una replicación rápida, firewalls de seguridad proactivos y sistemas de backup diarios confiables.'
      ),
      bullets: [
        t('Auto-Scaling Orchestration', 'Orquestación de Escalado Automático'),
        t('Military-Grade Decoupled Security', 'Seguridad Desacoplada de Grado Militar'),
        t('Multi-Region Live Replication', 'Replicación en Vivo en Múltiples Regiones'),
        t('Continuous Server Integration & Deployments', 'Integración e Implementación Continua de Servidores')
      ]
    }
  ];

  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const activeService = services.find(s => s.id === activeServiceId) || null;

  const handleOpenContact = () => {
    setActiveServiceId(null);
    // Smooth scroll to contact
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      ref={containerRef}
      className="min-h-screen pt-24 pb-16 overflow-hidden relative flex items-center justify-center cursor-default isolate bg-[#080a0f] main-content-section"
    >
      {/* 3D WebGL Particle Swarm & Cyber Grid Overlay Background */}
      <ThreeBackground />

      {/* Radiant Background Glows behind cards */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-brand-red/10 rounded-full blur-[140px] -z-22 opacity-40 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[140px] -z-22 opacity-30 pointer-events-none" />

      <div className="w-full max-w-[1400px] mx-auto px-6 lg:px-12 py-8 relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:gap-14">
          
          {/* Upper Info Header Segment */}
          <div className="max-w-4xl text-left">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-[64px] font-sans font-extrabold leading-[1.05] text-white tracking-tight mb-6 specialized-title"
            >
              {t('Specialized Digital Solutions.', 'Soluciones Digitales Especializadas.')}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="text-slate-300 text-sm md:text-[15px] leading-relaxed max-w-2xl font-sans font-light tracking-wide"
            >
              {t(
                "We don't just build software; we architect ecosystems. Each solution is engineered to solve specific operational bottlenecks while maintaining enterprise-grade security.",
                "No solo creamos software; diseñamos ecosistemas. Cada solución está desarrollada para resolver cuellos de botella operativos específicos mientras se mantiene la seguridad de nivel empresarial."
              )}
            </motion.p>
          </div>

          {/* Central Service Cards Grid (3 glassmorphism cards layout) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-4 services-grid">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
                onClick={() => setActiveServiceId(service.id)}
                className="group relative p-7 md:p-8 bg-[#0f131c]/70 border border-[#9e1a2a]/25 hover:border-[#9e1a2a]/60 hover:bg-[#151a26]/85 rounded-[1rem] shadow-[0_12px_44px_rgba(0,0,0,0.6),0_0_15px_rgba(158,26,42,0.08)] hover:shadow-[0_12px_44px_rgba(0,0,0,0.7),0_0_25px_rgba(158,26,42,0.22)] backdrop-blur-md transition-all duration-300 overflow-hidden cursor-pointer"
              >
                {/* Subtle corner light reflection highlight */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-tr from-transparent via-[#9e1a2a]/5 to-[#9e1a2a]/10 rounded-bl-full pointer-events-none transition-opacity duration-500 opacity-60 group-hover:opacity-100" />
                
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    {/* Database, LayoutGrid or Cloud Icon Frame */}
                    <div className="mb-6 inline-flex p-3 rounded-lg bg-[#080d15] border border-white/5 ring-1 ring-white/5 group-hover:border-[#9e1a2a]/30 transition-colors">
                      {service.icon}
                    </div>
                    
                    <h3 className="text-[17px] font-sans font-bold text-white mb-3 group-hover:text-amber-500 transition-colors tracking-wide">
                      {service.title}
                    </h3>
                    
                    <p className="text-slate-400 text-[12.5px] leading-relaxed font-sans font-light">
                      {service.description}
                    </p>

                    <div className="mt-5 text-[11px] font-semibold text-brand-red group-hover:text-amber-500 flex items-center gap-1.5 transition-colors">
                      <span>{t('Learn More', 'Saber Más')}</span>
                      <span>→</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>

      {/* Explanatory Popup Modals with Framer Motion Integration */}
      <AnimatePresence>
        {activeService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 select-none">
            {/* Backdrop Blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveServiceId(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Glass Container */}
            <motion.div
              initial={{ scale: 0.92, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 30, opacity: 0 }}
              transition={{ type: 'spring', damping: 24, stiffness: 220 }}
              className="relative w-full max-w-4xl bg-[#0b0e14]/95 border border-[#9e1a2a]/35 rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.9),0_0_35px_rgba(158,26,42,0.18)] overflow-hidden z-10 max-h-[90vh] md:max-h-auto overflow-y-auto"
            >
              {/* Top gradient highlight banner */}
              <div className="h-1 bg-gradient-to-r from-[#9e1a2a] via-amber-500 to-cyan-500 w-full" />

              {/* Close Button */}
              <button
                onClick={() => setActiveServiceId(null)}
                className="absolute top-4 right-4 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white p-2 rounded-xl transition-all duration-200 z-10 cursor-pointer border border-white/5 hover:border-white/10"
                aria-label={t('Close Modal', 'Cerrar Ventana')}
              >
                <X size={18} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* 1. Left side 3D System representation image */}
                <div className="md:col-span-5 relative h-56 md:h-auto min-h-[220px] md:min-h-[440px] bg-slate-950 overflow-hidden border-b md:border-b-0 md:border-r border-[#9e1a2a]/20">
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent via-[#0b0e14]/40 to-[#0b0e14]" />
                  <img
                    src={activeService.image}
                    alt={activeService.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-80"
                  />
                  {/* Subtle Tech Stamp Overlay on bottom-left corner of image */}
                  <div className="absolute bottom-4 left-4 font-mono text-[9px] text-cyan-400/65 flex items-center gap-1 bg-[#0b0e14]/85 px-2 py-1 rounded-sm border border-white/5">
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping" />
                    <span>SYSTEM_INFRA // INTEGRATED</span>
                  </div>
                </div>

                {/* 2. Right side info details */}
                <div className="md:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-between">
                  <div>
                    {/* Header: icon & path label */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-[#080d15] border border-white/5 rounded-lg">
                        {activeService.icon}
                      </div>
                      <span className="font-mono text-[11px] text-amber-500 tracking-wider uppercase font-medium">
                        RM TECHNOLOGIES // {activeService.id}
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="text-2xl sm:text-3xl font-sans font-extrabold text-white mb-4 tracking-tight">
                      {activeService.title}
                    </h2>

                    {/* Short & detailed descriptions */}
                    <p className="text-amber-500/90 text-sm font-medium mb-3 leading-relaxed">
                      {activeService.description}
                    </p>

                    <p className="text-slate-300 text-[13px] leading-relaxed mb-6 font-light">
                      {activeService.details}
                    </p>

                    {/* Key features checklist */}
                    <div className="space-y-2.5 mb-8">
                      <span className="text-[11px] font-mono text-slate-400 uppercase tracking-widest block mb-2.5">
                        {t('Performance Milestones', 'Especificaciones Tecnológicas')}
                      </span>
                      {activeService.bullets.map((bullet) => (
                        <div key={bullet} className="flex items-start gap-2.5 text-xs text-slate-200">
                          <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span className="font-sans font-light">{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-white/5">
                    <button
                      onClick={handleOpenContact}
                      className="flex-1 bg-gradient-to-r from-[#9e1a2a] to-[#c42d3e] hover:from-[#c42d3e] hover:to-[#da3e50] text-white font-bold text-xs py-3 px-5 rounded-xl cursor-pointer hover:shadow-lg hover:shadow-brand-red/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                    >
                      <Calendar size={14} />
                      <span>{t('Schedule Integration Inquiry', 'Agendar Consulta de Integración')}</span>
                    </button>
                    <button
                      onClick={() => setActiveServiceId(null)}
                      className="sm:w-32 border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white font-semibold text-xs py-3 rounded-xl cursor-pointer active:scale-[0.98] transition-all text-center"
                    >
                      {t('Close', 'Cerrar')}
                    </button>
                  </div>

                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
