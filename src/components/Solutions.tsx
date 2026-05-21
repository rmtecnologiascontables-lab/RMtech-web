import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Database, 
  LayoutDashboard, 
  Smartphone, 
  Cloud, 
  Share2, 
  Lock,
  ArrowUpRight,
  X,
  CheckCircle2,
  Zap
} from 'lucide-react';

import { useLanguage } from '../context/LanguageContext';

interface SolutionDetail {
  title: string;
  description: string;
  longDesc: string;
  icon: React.ReactNode;
  features: string[];
  image: string;
}

export default function Solutions() {
  const { t } = useLanguage();
  const [selectedSolution, setSelectedSolution] = useState<SolutionDetail | null>(null);

  const solutions: SolutionDetail[] = [
    {
      title: t('Enterprise ERP', 'ERP Empresarial'),
      description: t(
        'Centralized management systems designed to unify your departments and automate complex workflows.',
        'Sistemas de gestión centralizados diseñados para unificar sus departamentos y automatizar flujos de trabajo complejos.'
      ),
      longDesc: t(
        'Our Enterprise Resource Planning solutions are engineered to be the central nervous system of your business. We integrate disparate data streams into a single source of truth, enabling real-time decision making and automated operational efficiency.',
        'Nuestras soluciones de planificación de recursos empresariales están diseñadas para ser el sistema nervioso central de su empresa. Integramos flujos de datos dispares en una única fuente de verdad, lo que permite la toma de decisiones en tiempo real y la eficiencia operativa automatizada.'
      ),
      icon: <Database className="text-brand-red" size={28} />,
      features: [
        t('Real-time reporting', 'Reportes en tiempo real'),
        t('Resource optimization', 'Optimización de recursos'),
        t('Legacy integration', 'Integración de legado')
      ],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200"
    },
    {
      title: t('Custom CRM Portals', 'Portales CRM Personalizados'),
      description: t(
        'Bespoke client management platforms that prioritize relationship depth and sales automation.',
        'Plataformas de gestión de clientes a medida que priorizan la profundidad de la relación y la automatización de ventas.'
      ),
      longDesc: t(
        'We build custom Relationship Management portals that don\'t just store data, but generate actionable insights. From automated lead nurturing to high-touch client service portals, we redefine how you connect with your market.',
        'Creamos portales personalizados de gestión de relaciones que no solo almacenan datos, sino que generan información procesable. Desde la captación automatizada de clientes potenciales hasta portales de atención al cliente de alto nivel, redefinimos cómo se conecta con su mercado.'
      ),
      icon: <LayoutDashboard className="text-brand-red" size={28} />,
      features: [
        t('Lead tracking', 'Seguimiento de leads'),
        t('Client portals', 'Portales de clientes'),
        t('Automated follow-ups', 'Seguimientos automatizados')
      ],
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200"
    },
    {
      title: t('Cloud Infrastructure', 'Infraestructura en la Nube'),
      description: t(
        'Scalable cloud architectures built for 99.9% uptime and global low-latency performance.',
        'Arquitecturas de nube escalables creadas para un tiempo de actividad del 99,9 % y un rendimiento global de baja latencia.'
      ),
      longDesc: t(
        'Our cloud-native strategies ensure your application is resilient, scalable, and cost-effective. We specialize in serverless architectures and microservices that grow with your business, ensuring zero-downtime deployments.',
        'Nuestras estrategias nativas de la nube garantizan que su aplicación sea resiliente, escalable y rentable. Nos especializamos en arquitecturas sin servidor y microservicios que crecen con su negocio, garantizando implementaciones sin tiempo de inactividad.'
      ),
      icon: <Cloud className="text-brand-red" size={28} />,
      features: [
        t('Auto-scaling groups', 'Grupos de auto-escalado'),
        t('Edge computing', 'Computación al borde'),
        t('Serverless deployment', 'Despliegue sin servidor')
      ],
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200"
    },
    {
      title: t('Mobile Ecosystems', 'Ecosistemas Móviles'),
      description: t(
        'Native and cross-platform mobile applications that extend your business to every device.',
        'Aplicaciones móviles nativas y multiplataforma que extienden su negocio a cada dispositivo.'
      ),
      longDesc: t(
        'Extend your enterprise reach with high-performance mobile applications. We focus on seamless user experiences, offline-first reliability, and deep device integration to keep your workforce or customers connected anywhere.',
        'Amplíe su alcance empresarial con aplicaciones móviles de alto rendimiento. Nos enfocamos en experiencias de usuario fluidas, confiabilidad priorizando el modo offline e integración profunda con el dispositivo para que su equipo o clientes estén conectados en cualquier lugar.'
      ),
      icon: <Smartphone className="text-brand-red" size={28} />,
      features: [
        t('Offline sync', 'Sincronización sin conexión'),
        t('Push notifications', 'Notificaciones push'),
        t('Biometric security', 'Seguridad biométrica')
      ],
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1200"
    },
    {
      title: t('Security Auditing', 'Auditoría de Seguridad'),
      description: t(
        'Comprehensive security layers including penetration testing and zero-trust architecture.',
        'Capas de seguridad integrales que incluyen pruebas de penetración y arquitectura de confianza cero.'
      ),
      longDesc: t(
        'In an era of increasing digital threats, we provide a zero-tolerance approach to security. Our auditing and implementation services cover everything from code-level vulnerability scanning to enterprise-wide encryption and access management.',
        'En una era de crecientes amenazas digitales, ofrecemos un enfoque de tolerancia cero ante la seguridad. Nuestros servicios de auditoría e implementación cubren todo, desde el escaneo de vulnerabilidades a nivel de código hasta el cifrado y la gestión de acceso en toda la empresa.'
      ),
      icon: <Lock className="text-brand-red" size={28} />,
      features: [
        t('Encryption', 'Cifrado'),
        t('Threat detection', 'Detección de amenazas'),
        t('Compliance-ready', 'Listo para el cumplimiento')
      ],
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200"
    },
    {
      title: t('API Integrations', 'Integraciones API'),
      description: t(
        'Seamlessly connect your various services into a unified, high-performance data fabric.',
        'Conecte sin problemas sus diversos servicios en un tejido de datos unificado y de alto rendimiento.'
      ),
      longDesc: t(
        'Break down data silos with robust API engineering. We create high-performance middleware that synchronizes information across your entire software stack, enabling seamless automation and unified data reporting.',
        'Elimine los silos de datos con una ingeniería de API robusta. Creamos middleware de alto rendimiento que sincroniza la información en toda su pila de software, lo que permite una automatización fluida y reportes de datos unificados.'
      ),
      icon: <Share2 className="text-brand-red" size={28} />,
      features: [
        t('Webhook support', 'Soporte de webhook'),
        t('Rate limiting', 'Limitación de tasa'),
        t('Custom connectors', 'Conectores personalizados')
      ],
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=1200"
    }
  ];

  return (
    <section id="solutions" className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              {t('Specialized', 'Soluciones Digitales')} <br />
              <span className="text-gradient">{t('Digital Solutions.', 'Especializadas.')}</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">
              {t(
                "We don't just build software; we architect ecosystems. Each solution is engineered to solve specific operational bottlenecks while maintaining enterprise-grade security.",
                "No solo creamos software; arquitecturamos ecosistemas. Cada solución está diseñada para resolver cuellos de botella operativos específicos mientras mantiene una seguridad de nivel empresarial."
              )}
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {solutions.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 50, x: idx % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelectedSolution(item)}
              className="group relative p-8 glass-card hover:bg-brand-border/30 transition-all duration-500 overflow-hidden card-3d cursor-pointer"
            >
              {/* Highlight effect */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-red/5 rounded-full blur-3xl -translate-y-16 translate-x-16 group-hover:bg-brand-red/10 transition-colors" />

              <div className="relative z-10">
                <div className="mb-6 inline-flex p-3 rounded-xl bg-brand-dark border border-brand-border group-hover:border-brand-red/50 transition-colors">
                  {item.icon}
                </div>
                
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-brand-red transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                  {item.description}
                </p>

                <div className="flex items-center gap-2 text-brand-red text-xs font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                  {t('Deep Dive', 'Análisis Profundo')}
                  <Zap size={14} />
                </div>
              </div>

              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight className="text-brand-red" size={20} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal / Overlay */}
        <AnimatePresence>
          {selectedSolution && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedSolution(null)}
                className="absolute inset-0 bg-black/90 backdrop-blur-xl"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 50, rotateX: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 50, rotateX: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="relative w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-[2.5rem] bg-brand-surface border-4 border-white/10 shadow-[0_0_150px_rgba(158,26,42,0.4)] flex flex-col md:flex-row perspective-2000"
              >
                <button 
                  onClick={() => setSelectedSolution(null)}
                  className="absolute top-6 right-6 z-30 w-12 h-12 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-brand-red transition-colors border border-white/10"
                >
                  <X size={24} />
                </button>

                <div className="w-full md:w-5/12 relative h-64 md:h-auto overflow-hidden">
                   <img 
                    src={selectedSolution.image} 
                    alt={selectedSolution.title}
                    className="w-full h-full object-cover"
                   />
                   <div className="absolute inset-0 bg-linear-to-t from-brand-surface via-transparent to-transparent md:bg-linear-to-r md:from-transparent md:via-transparent md:to-brand-surface" />
                   <div className="absolute bottom-6 left-6 p-4 backdrop-blur-md bg-black/40 border border-white/10 rounded-xl hidden md:block">
                      <div className="flex items-center gap-3">
                         <div className="w-2 h-2 rounded-full bg-brand-red animate-pulse shadow-[0_0_10px_rgba(158,26,42,1)]" />
                         <span className="text-xs font-mono uppercase tracking-[0.2em] text-white/80">{selectedSolution.title} {t('Visualization', 'Visualización')}</span>
                      </div>
                   </div>
                </div>

                <div className="w-full md:w-7/12 p-10 md:p-14 overflow-y-auto custom-scrollbar">
                  <div className="flex items-center gap-6 mb-8">
                    <div className="p-4 rounded-2xl bg-brand-red/10 border border-brand-red/20 shadow-2xl shadow-brand-red/10">
                      {selectedSolution.icon}
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-[0.3em] text-brand-red font-black mb-1 block">{t('Core Architecture', 'Arquitectura Central')}</span>
                      <h3 className="text-4xl font-black">{selectedSolution.title}</h3>
                    </div>
                  </div>
                  
                  <p className="text-slate-300 text-xl leading-relaxed mb-10 font-medium italic">
                    "{selectedSolution.longDesc}"
                  </p>

                  <div className="space-y-6 mb-12">
                    <h4 className="text-xs uppercase tracking-[0.3em] text-brand-red font-black flex items-center gap-3">
                       <span className="w-8 h-[2px] bg-brand-red" />
                       {t('Technical Specifications', 'Especificaciones Técnicas')}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {selectedSolution.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 group hover:border-brand-red/30 transition-all hover:bg-white/[0.07] active:scale-[0.98]">
                          <CheckCircle2 size={22} className="text-brand-red shrink-0" />
                          <span className="text-base font-semibold text-slate-100">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-6">
                    <a 
                      href="#contact" 
                      onClick={() => setSelectedSolution(null)}
                      className="btn-thick flex-1 inline-flex items-center justify-center gap-3 bg-brand-red hover:bg-brand-red-light text-white px-10 py-5 rounded-2xl font-black text-lg transition-all"
                    >
                      {t('Engineer This Solution', 'Ingeniar esta Solución')}
                      <Zap size={20} />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 p-10 rounded-3xl border-4 border-brand-red/20 bg-linear-to-br from-brand-red/10 to-brand-surface flex flex-col md:flex-row items-center justify-between gap-8 card-3d shadow-2xl"
        >
          <div>
            <h4 className="text-2xl font-bold mb-2">{t('Need a completely custom engine?', '¿Necesitas un motor completamente a medida?')}</h4>
            <p className="text-slate-400">{t('Our R&D team specializes in novel technical challenges.', 'Nuestro equipo de I+D se especializa en desafíos técnicos novedosos.')}</p>
          </div>
          <button className="btn-thick bg-brand-red hover:bg-brand-red-light text-white px-12 py-5 rounded-2xl font-black text-lg transition-all shadow-xl shadow-brand-red/20 whitespace-nowrap">
            {t('Consult Our Architects', 'Consulta a Nuestros Arquitectos')}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
