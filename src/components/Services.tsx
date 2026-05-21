import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Shield, Zap, Globe, Cpu, BarChart3, X, Database, Users, Cloud, Smartphone, Lock, Share2, CheckCircle2 } from 'lucide-react';

import { useLanguage } from '../context/LanguageContext';
import { ContainerScroll } from './ui/container-scroll-animation';

interface ServiceDetail {
  title: string;
  desc: string;
  longDesc: string;
  features: string[];
  image: string;
  icon: React.ReactNode;
}

export default function Services() {
  const { t } = useLanguage();
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);

  const services: ServiceDetail[] = [
    {
      title: t('Enterprise ERP', 'ERP Empresarial'),
      desc: t(
        'Centralized management systems designed to unify your departments.',
        'Sistemas de gestión centralizados diseñados para unificar sus departamentos.'
      ),
      longDesc: t(
        'Centralized management systems designed to unify your departments and automate complex workflows. We build robust architectures that handle everything from supply chain to human resources with surgical precision.',
        'Sistemas de gestión centralizados diseñados para unificar sus departamentos y automatizar flujos de trabajo complejos. Construimos arquitecturas robustas que manejan todo, desde la cadena de suministro hasta los recursos humanos con precisión quirúrgica.'
      ),
      features: [
        t('Real-time reporting', 'Reportes en tiempo real'),
        t('Resource optimization', 'Optimización de recursos'),
        t('Legacy integration', 'Integración heredada')
      ],
      image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=1200",
      icon: <Database className="text-brand-red" size={24} />,
    },
    {
      title: t('Custom CRM Portals', 'Portales CRM Personalizados'),
      desc: t(
        'Bespoke client management platforms that prioritize relationship depth.',
        'Plataformas de gestión de clientes a medida que priorizan la profundidad de la relación.'
      ),
      longDesc: t(
        'Bespoke client management platforms that prioritize relationship depth and sales automation. We transform how you interact with your customers by providing data-driven insights and self-service portals.',
        'Plataformas de gestión de clientes a medida que priorizan la profundidad de la relación y la automatización de ventas. Transformamos la forma en que interactúa con sus clientes proporcionando información basada en datos y portales de autoservicio.'
      ),
      features: [
        t('Lead tracking', 'Seguimiento de prospectos'),
        t('Client portals', 'Portales de clientes'),
        t('Automated follow-ups', 'Seguimientos automatizados')
      ],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
      icon: <Users className="text-brand-red" size={24} />,
    },
    {
      title: t('Cloud Infrastructure', 'Infraestructura en la Nube'),
      desc: t(
        'Scalable cloud architectures built for 99.9% uptime.',
        'Arquitecturas de nube escalables construidas para un 99.9% de tiempo de actividad.'
      ),
      longDesc: t(
        'Scalable cloud architectures built for 99.9% uptime and global low-latency performance. Our cloud experts deploy infrastructure that adapts dynamically to your traffic demands while maintaining rigorous cost control.',
        'Arquitecturas de nube escalables construidas para un 99.9% de tiempo de actividad y un rendimiento global de baja latencia. Nuestros expertos en la nube despliegan una infraestructura que se adapta dinámicamente a sus demandas de tráfico manteniendo un control de costos riguroso.'
      ),
      features: [
        t('Real-time reporting', 'Reportes en tiempo real'),
        t('Resource optimization', 'Optimización de recursos'),
        t('Legacy integration', 'Integración heredada')
      ],
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200",
      icon: <Cloud className="text-brand-red" size={24} />,
    },
    {
      title: t('Mobile Ecosystems', 'Ecosistemas Móviles'),
      desc: t(
        'Native and cross-platform applications for every device.',
        'Aplicaciones nativas y multiplataforma para cada dispositivo.'
      ),
      longDesc: t(
        'Native and cross-platform mobile applications that extend your business to every device. We create seamless mobile experiences that leverage device-specific capabilities while maintaining code-base efficiency.',
        'Aplicaciones móviles nativas y multiplataforma que extienden su negocio a cada dispositivo. Creamos experiencias móviles fluidas que aprovechan las capacidades específicas del dispositivo manteniendo la eficiencia de la base de código.'
      ),
      features: [
        t('Offline sync', 'Sincronización fuera de línea'),
        t('Push notifications', 'Notificaciones push'),
        t('Biometric security', 'Seguridad biométrica')
      ],
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1200",
      icon: <Smartphone className="text-brand-red" size={24} />,
    },
    {
      title: t('Security Auditing', 'Auditoría de Seguridad'),
      desc: t(
        'Comprehensive security layers including penetration testing.',
        'Capas de seguridad integrales que incluyen pruebas de penetración.'
      ),
      longDesc: t(
        'Comprehensive security layers including penetration testing and zero-trust architecture. We protect your enterprise assets with multi-vector defense systems and continuous vulnerability monitoring.',
        'Capas de seguridad integrales que incluyen pruebas de penetración y arquitectura de confianza cero. Protegemos sus activos empresariales con sistemas de defensa multi-vector y monitoreo continuo de vulnerabilidades.'
      ),
      features: [
        t('Encryption', 'Cifrado'),
        t('Threat detection', 'Detección de amenazas'),
        t('Compliance-ready', 'Preparado para cumplimiento')
      ],
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200",
      icon: <Lock className="text-brand-red" size={24} />,
    },
    {
      title: t('API Integrations', 'Integraciones de API'),
      desc: t(
        'Seamlessly connect your various services into a unified fabric.',
        'Conecte perfectamente sus diversos servicios en un tejido unificado.'
      ),
      longDesc: t(
        'Seamlessly connect your various services into a unified, high-performance data fabric. We eliminate data silos by engineering robust middleware and microservices that synchronize information across your entire stack.',
        'Conecte perfectamente sus diversos servicios en un tejido de datos unificado y de alto rendimiento. Eliminamos los silos de datos mediante la ingeniería de middleware y microservicios robustos que sincronizan la información en toda su pila tecnológica.'
      ),
      features: [
        t('Webhook support', 'Soporte de Webhooks'),
        t('Rate limiting', 'Limitación de tasa'),
        t('Custom connectors', 'Conectores personalizados')
      ],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
      icon: <Share2 className="text-brand-red" size={24} />,
    },
  ];

  return (
    <section id="services" className="py-24 bg-brand-surface relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-brand-border to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              {t('Scalable Services for', 'Servicios Escalables para')} <br />
              <span className="text-brand-red">{t('Modern Operations.', 'Operaciones Modernas.')}</span>
            </h2>
            <p className="text-slate-400 text-lg">
              {t(
                'We specialize in custom application development, crafting scalable, secure, and adaptable solutions tailored to streamline your workflow and future-proof technology.',
                'Nos especializamos en el desarrollo de aplicaciones personalizadas, creando soluciones escalables, seguras y adaptables diseñadas para optimizar su flujo de trabajo.'
              )}
            </p>
          </motion.div>
          <motion.a 
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            href="#contact"
            className="btn-thick bg-brand-red hover:bg-brand-red-light text-white px-10 py-4 rounded-xl font-black text-lg transition-all whitespace-nowrap self-start"
            id="services-book-button"
          >
            {t('Book a Meeting', 'Agendar Cita')}
          </motion.a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelectedService(service)}
              className="p-8 glass-card hover:bg-brand-border/40 transition-all group cursor-pointer card-3d"
            >
              <div className="w-12 h-12 rounded-lg bg-brand-dark flex items-center justify-center mb-6 border border-brand-border group-hover:border-brand-red/50 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-white transition-colors">{service.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">{service.desc}</p>
              <div className="flex items-center gap-2 text-brand-red text-xs font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                {t('View Details', 'Ver Detalles')}
                <Zap size={14} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal / Overlay */}
        <AnimatePresence>
          {selectedService && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedService(null)}
                className="absolute inset-0 bg-black/80 backdrop-blur-md"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 50 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-[2.5rem] bg-brand-surface border-4 border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.5)] flex flex-col md:flex-row"
              >
                <button 
                  onClick={() => setSelectedService(null)}
                  className="absolute top-6 right-6 z-30 w-12 h-12 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-brand-red transition-colors"
                >
                  <X size={24} />
                </button>

                <div className="w-full md:w-2/5 relative h-64 md:h-auto overflow-hidden">
                   <img 
                    src={selectedService.image} 
                    alt={selectedService.title}
                    className="w-full h-full object-cover"
                   />
                   <div className="absolute inset-0 bg-linear-to-t from-brand-surface via-transparent to-transparent md:bg-linear-to-r md:from-transparent md:via-transparent md:to-brand-surface" />
                </div>

                <div className="w-full md:w-3/5 p-8 md:p-12 overflow-y-auto custom-scrollbar">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 rounded-xl bg-brand-red/10 border border-brand-red/20 shadow-lg shadow-brand-red/5">
                      {selectedService.icon}
                    </div>
                    <h3 className="text-3xl font-bold">{selectedService.title}</h3>
                  </div>
                  
                  <p className="text-slate-300 text-lg leading-relaxed mb-8">
                    {selectedService.longDesc}
                  </p>

                  <div className="space-y-4 mb-10">
                    <h4 className="text-xs uppercase tracking-[0.2em] text-brand-red font-black">{t('Core Features', 'Funcionalidades Clave')}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {selectedService.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 group hover:border-brand-red/30 transition-colors">
                          <CheckCircle2 size={18} className="text-brand-red" />
                          <span className="text-sm font-medium text-slate-200">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <a 
                    href="#contact" 
                    onClick={() => setSelectedService(null)}
                    className="btn-thick w-full md:w-auto inline-flex items-center justify-center gap-3 bg-brand-red hover:bg-brand-red-light text-white px-10 py-4 rounded-xl font-bold text-lg"
                  >
                    {t('Request Consultation', 'Solicitar Consulta')}
                    <Zap size={18} />
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <div className="mt-20">
          <ContainerScroll
            titleComponent={
              <div className="flex items-center justify-center flex-col">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                  {t('Architecture First', 'Arquitectura Primero')}
                </h2>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-8">
                  {t(
                    'Our process starts with deep architectural planning to ensure your application is built on a foundation of reliability and security.',
                    'Nuestro proceso comienza con una profunda planificación arquitectónica para asegurar que su aplicación se construya sobre una base de confiabilidad y seguridad.'
                  )}
                </p>
              </div>
            }
          >
            <div className="h-full w-full bg-brand-surface dark:bg-zinc-900 border-2 border-white/10 rounded-2xl p-6 overflow-hidden relative">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
                <div className="space-y-6">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <h4 className="text-brand-red font-bold mb-2">{t('01. Discovery & Audit', '01. Descubrimiento y Auditoría')}</h4>
                    <p className="text-sm text-slate-400">{t('Deep mapping of existing systems and legacy constraints.', 'Mapeo profundo de sistemas existentes y limitaciones heredadas.')}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <h4 className="text-brand-red font-bold mb-2">{t('02. Schema Design', '02. Diseño de Esquema')}</h4>
                    <p className="text-sm text-slate-400">{t('Data modeling optimized for high-throughput enterprise scale.', 'Modelado de datos optimizado para escala empresarial de alto rendimiento.')}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-brand-red/10 border border-brand-red/20 shadow-lg shadow-brand-red/5">
                    <h4 className="text-brand-red font-bold mb-2">{t('03. High-Availability Layer', '03. Capa de Alta Disponibilidad')}</h4>
                    <p className="text-sm text-slate-400">{t('Multi-region deployment strategies with instant failover.', 'Estrategias de despliegue multiregión con recuperación instantánea.')}</p>
                  </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black/40">
                  <img
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200"
                    alt="Analytics and Architecture"
                    className="w-full h-full object-cover opacity-50"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="p-4 backdrop-blur-md bg-black/50 border border-white/10 rounded-xl">
                      <BarChart3 className="text-brand-red mx-auto mb-2" size={40} />
                      <span className="text-xs uppercase tracking-widest text-white/60">{t('System Monitoring', 'Monitoreo del Sistema')}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-4 right-6 flex items-center gap-2">
                <Cpu className="text-brand-red" size={16} />
                <span className="text-[10px] uppercase tracking-widest text-slate-500 font-mono">{t('Enterprise Intelligence Kernel v4.2', 'Núcleo de Inteligencia Empresarial v4.2')}</span>
              </div>
            </div>
          </ContainerScroll>
        </div>
      </div>
    </section>
  );
}

