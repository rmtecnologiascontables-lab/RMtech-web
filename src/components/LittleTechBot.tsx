import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, X, Bot, MessageSquare, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import contextData from '../data/context.json';
import developerRules from '../data/developer-rules.json';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function LittleTechBot() {
  const { lang, setLang, t } = useLanguage();
  const [showModal, setShowModal] = useState(true);
  const [showTrigger, setShowTrigger] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isDevMode, setIsDevMode] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: lang === 'ES' 
        ? '¡Hola! Soy **Little Tech**. Estoy listo para platicarte sobre nuestros proyectos de desarrollo de software a medida y soluciones operivas en **RM Technologies**. ¿En qué puedo ayudarte hoy, compadre?'
        : 'Hello! I am **Little Tech**. I am ready to talk to you about our bespoke software engineering projects and custom business solutions at **RM Technologies**. How can I help you today, buddy?'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  // Check URL query parameters or localStorage for developer token or mode=dev
  useEffect(() => {
    const localToken = localStorage.getItem('RM_DEV_LICENCE');
    const urlParams = new URLSearchParams(window.location.search);
    const urlToken = urlParams.get('token') || urlParams.get('license');
    const urlMode = urlParams.get('mode');

    if (localToken === 'RM_DEV_2026_PRO' || urlToken === 'RM_DEV_2026_PRO' || urlMode === 'dev') {
      setIsDevMode(true);
      localStorage.setItem('RM_DEV_LICENCE', 'RM_DEV_2026_PRO');
      console.log("%c[RM Technologies Dev-console] Developer mode is ACTIVE! (?mode=dev recognized)", "color: #22c55e; font-weight: bold; background: #0c101a; padding: 6px; border-radius: 4px;");
    } else {
      console.log("%c[RM Technologies Dev-console] Add ?mode=dev or input token 'RM_DEV_2026_PRO' to unlock developer mode in chat!", "color: #06b6d4; font-weight: bold; background: #0c101a; padding: 6px;");
    }
  }, []);

  // Update initial message language if list contains only the greeting
  useEffect(() => {
    if (messages.length === 1) {
      setMessages([
        {
          role: 'assistant',
          content: lang === 'ES'
            ? '¡Hola! Soy **Little Tech**. Estoy listo para platicarte sobre nuestros proyectos de desarrollo de software a medida y soluciones operativas en **RM Technologies**. ¿En qué puedo ayudarte hoy, compadre?'
            : 'Hello! I am **Little Tech**. I am ready to talk to you about our bespoke software engineering projects and custom business solutions at **RM Technologies**. How can I help you today, buddy?'
        }
      ]);
    }
  }, [lang]);

  const handleAcceptModal = () => {
    setShowModal(false);
    setTimeout(() => {
      setShowTrigger(true);
    }, 450);
  };

  const getLocalResponse = (input: string, currentLangToUse: 'EN' | 'ES'): string => {
    const text = input.trim();
    const lower = text.toLowerCase();
    
    // Check developer token activation in message
    if (text === "RM_DEV_2026_PRO") {
      setIsDevMode(true);
      localStorage.setItem('RM_DEV_LICENCE', 'RM_DEV_2026_PRO');
      return currentLangToUse === 'ES' 
        ? developerRules.respuestas_sistema.licencia_activada 
        : "🔓 [DEVELOPER MODE ACTIVE]: Advanced behavior kernel successfully unlocked. Neural communication established.";
    }

    if (text.length > 300) {
      return currentLangToUse === 'ES'
        ? developerRules.respuestas_sistema.error_limite
        : "⚠️ Message too long. Please simplify your inquiry to optimize processing (max 300 characters).";
    }

    // Greeting matching
    if (lower.match(/\b(hola|buenos dias|buenas tardes|buenas noches|saludos|hello|hi|hey|greetings|howdy|que tal|qué tal)\b/)) {
      return currentLangToUse === 'ES'
        ? "¡Hola compadre! Soy Little Tech, el núcleo de inteligencia adaptativa de RM Technologies Inc. ¿En qué módulo tecnológico o de desarrollo te puedo asistir hoy?"
        : "Hello mate! I am Little Tech, the adaptive intelligence core of RM Technologies Inc. Which technology or development module can I assist you with today?";
    }

    // Services detailed matching
    if (lower.includes("erp") || lower.includes("gestion") || lower.includes("gestión")) {
      return currentLangToUse === 'ES'
        ? `• **ERP Empresarial**: ${contextData.servicios.erp_es}`
        : `• **Enterprise ERP**: ${contextData.servicios.erp_en}`;
    }
    if (lower.includes("crm") || lower.includes("portal") || lower.includes("clientes") || lower.includes("client")) {
      return currentLangToUse === 'ES'
        ? `• **Portales CRM Personalizados**: ${contextData.servicios.crm_es}`
        : `• **Custom CRM Portals**: ${contextData.servicios.crm_en}`;
    }
    if (lower.includes("cloud") || lower.includes("nube") || lower.includes("infra") || lower.includes("servidor") || lower.includes("server") || lower.includes("aws") || lower.includes("latency")) {
      return currentLangToUse === 'ES'
        ? `• **Infraestructura en la Nube**: ${contextData.servicios.cloud_es}`
        : `• **Cloud Infrastructure**: ${contextData.servicios.cloud_en}`;
    }
    if (lower.includes("mobile") || lower.includes("celular") || lower.includes("movil") || lower.includes("móvil") || lower.includes("app") || lower.includes("ios") || lower.includes("android") || lower.includes("device")) {
      return currentLangToUse === 'ES'
        ? `• **Ecosistemas Móviles**: ${contextData.servicios.mobile_es}`
        : `• **Mobile Ecosystems**: ${contextData.servicios.mobile_en}`;
    }
    if (lower.includes("security") || lower.includes("seguridad") || lower.includes("audit") || lower.includes("hack") || lower.includes("proteg") || lower.includes("zero-trust")) {
      return currentLangToUse === 'ES'
        ? `• **Auditoría de Seguridad**: ${contextData.servicios.security_es}`
        : `• **Security Auditing**: ${contextData.servicios.security_en}`;
    }
    if (lower.includes("api") || lower.includes("integra")) {
      return currentLangToUse === 'ES'
        ? `• **Integraciones API**: ${contextData.servicios.api_es}`
        : `• **API Integrations**: ${contextData.servicios.api_en}`;
    }

    // General services list query
    if (lower.match(/\b(servicio|services|hacen|hace|what do you do|ofrecen|soluciones|solutions|proyectos|modules|módulos)\b/)) {
      return currentLangToUse === 'ES'
        ? "En **RM Technologies** nos especializamos en diseñar soluciones de ingeniería de alto nivel:\n\n• **Enterprise ERP** (control integral)\n• **Custom CRM Portals** (portales inteligentes de clientes)\n• **Cloud Infrastructure** (nube ultra estable de baja latencia)\n• **Mobile Ecosystems** & **API Integrations** complejos.\n\nEscribe el nombre de algún módulo para obtener información detallada, compadre."
        : "At **RM Technologies**, we specialize in designing top-tier system architectures:\n\n• **Enterprise ERP** (operational control)\n• **Custom CRM Portals** (smart customer dashboards)\n• **Cloud Infrastructure** (low-latency highly-available instances)\n• **Mobile Ecosystems** & complex **API Integrations**.\n\nType the name of any service module to get direct parameters, buddy.";
    }

    // Contacts / Sales / Quotes
    if (lower.includes("contacto") || lower.includes("correo") || lower.includes("mari") || lower.includes("ana") || lower.includes("mex") || lower.includes("usa") || lower.includes("canada") || lower.includes("canadá") || lower.includes("telefono") || lower.includes("teléfono") || lower.includes("costo") || lower.includes("precio") || lower.includes("cotiz") || lower.includes("quote") || lower.includes("cita") || lower.includes("meeting") || lower.includes("sales") || lower.includes("ventas")) {
      return currentLangToUse === 'ES'
        ? `¡Por supuesto compadre! Para costos, proyectos o agendar un meeting, aquí tienes a nuestros expertos:\n\n• **México & Latinoamérica**: ${contextData.ventas.mexico.nombre} (${contextData.ventas.mexico.puesto_es})\n  📧 ${contextData.ventas.mexico.correo}\n  📞 ${contextData.ventas.mexico.telefono}\n\n• **Canadá & EE.UU.**: ${contextData.ventas.norteamerica.nombre} (${contextData.ventas.norteamerica.puesto_es})\n  📧 ${contextData.ventas.norteamerica.correo}\n  📞 ${contextData.ventas.norteamerica.telefono}\n\n¡Comunícate y armamos un diseño sin compromisos!`
        : `Sure, buddy! For system pricing, quotes, or scheduling consultation cycles, contact our sales specialists directly:\n\n• **Mexico & LATAM**: ${contextData.ventas.mexico.nombre} (${contextData.ventas.mexico.puesto_en})\n  📧 ${contextData.ventas.mexico.correo}\n  📞 ${contextData.ventas.mexico.telefono}\n\n• **Canada & USA**: ${contextData.ventas.norteamerica.nombre} (${contextData.ventas.norteamerica.puesto_en})\n  📧 ${contextData.ventas.norteamerica.correo}\n  📞 ${contextData.ventas.norteamerica.telefono}\n\nThey will get you sorted immediately!`;
    }

    // Process / Methodology
    if (lower.includes("metodo") || lower.includes("proceso") || lower.includes("pasos") || lower.includes("fases") || lower.includes("method") || lower.includes("como trabajan") || lower.includes("arquitectura")) {
      return currentLangToUse === 'ES'
        ? `Nuestra metodología se denomina **${contextData.metodologia.nombre_es}** en RM Technologies:\n\n• ${contextData.metodologia.fases_es[0]}\n• ${contextData.metodologia.fases_es[1]}\n• ${contextData.metodologia.fases_es[2]}`
        : `Our core engineering model is **${contextData.metodologia.nombre_en}**:\n\n• ${contextData.metodologia.fases_en[0]}\n• ${contextData.metodologia.fases_en[1]}\n• ${contextData.metodologia.fases_en[2]}`;
    }

    // Company / founders / mission
    if (lower.includes("historia") || lower.includes("mision") || lower.includes("misión") || lower.includes("empresa") || lower.includes("rm") || lower.includes("historia") || lower.includes("trayectoria")) {
      return currentLangToUse === 'ES'
        ? `**${contextData.empresa.nombre}** (Lema: _${contextData.empresa.lema_es}_)\n\n• **Misión**: ${contextData.empresa.mision_es}\n• **Nuestra Trayectoria**: ${contextData.empresa.historia_es}`
        : `**${contextData.empresa.nombre}** (Motto: _${contextData.empresa.lema_en}_)\n\n• **Mission**: ${contextData.empresa.mision_en}\n• **History**: ${contextData.empresa.historia_en}`;
    }

    // Fallback response from developer rules or english translated equivalent
    return currentLangToUse === 'ES'
      ? developerRules.respuestas_sistema.fallback_publico
      : "Understood, buddy. As the RM Technologies assistant, I can guide you through ERP, CRM, Cloud, Apps, Security, and API architectures. Which of these modules would you like to explore, or would you prefer to schedule a Meeting?";
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userText = inputValue;
    setInputValue('');
    
    // Auto detect language of user input and dynamically synchronize with the app's LanguageContext!
    const detectLanguage = (text: string): 'EN' | 'ES' => {
      const spanishWords = /\b(que|el|la|los|las|de|en|y|como|ayuda|precio|cotizar|contacto|hola|buenos|tardes|noches|saludos|servicios|hacen|misión|mision|arquitectura|fiscal|contable|mario|ana|quiero|necesito|cómo|compadre|comadre|hace|qué|gracias|por|favor|holaa)\b/i;
      return spanishWords.test(text) ? 'ES' : 'EN';
    };

    const activeLang = detectLanguage(userText);
    setLang(activeLang);

    const updatedMessages = [...messages, { role: 'user', content: userText } as Message];
    setMessages(updatedMessages);
    setIsLoading(true);

    // If NOT in developer mode, handle it entirely with local, lightning-fast static responses!
    if (!isDevMode) {
      setTimeout(() => {
        const reply = getLocalResponse(userText, activeLang);
        setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
        setIsLoading(false);
      }, 500);
      return;
    }

    // Deep cognitive AI behavior triggers API query when developer mode is unlocked
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: updatedMessages,
          isDevMode: true,
          devToken: 'RM_DEV_2026_PRO',
          lang: activeLang
        }),
      });

      if (!response.ok) {
        throw new Error('Network response error');
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: 'assistant', content: data.text }]);
    } catch (error) {
      console.error('Error contacting Little Tech API:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: activeLang === 'ES'
            ? 'Ay compadre, se desajustó el enrutador de mi red neuronal en modo avanzado. ¡Pero cuéntame nuevamente!'
            : 'Oh buddy, my cognitive router misaligned in advanced neural mode! Let us try again, mate!'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* 1. Welcome Modal with Blur backdrop */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            id="welcome-modal"
            className="fixed inset-0 bg-[#080d16]/90 backdrop-blur-md z-50 flex items-center justify-center p-4 selection:bg-brand-red/30"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#0b101b]/95 border border-brand-border hover:border-brand-red/30 p-8 rounded-2xl max-w-md w-full text-center shadow-2xl relative overflow-hidden transition-colors"
            >
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-red/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="w-16 h-16 bg-brand-red/10 border border-brand-red/20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                <Bot className="w-8 h-8 text-cyan-400" />
              </div>
              
              <h2 className="text-2xl font-display font-bold text-white mb-4 tracking-wide">
                {t('Welcome to RM Technologies', '¡Bienvenido a RM Technologies!')}
              </h2>
              <p className="text-slate-400 leading-relaxed mb-6 text-sm">
                {t(
                  'To deeply explore our projects, methodologies, and engineering services, we recommend using our smart assistant on screen. It will guide you at all times!',
                  'Para explorar a fondo nuestros proyectos, metodologías y servicios de ingeniería, te recomendamos usar nuestro asistente inteligente en pantalla. ¡Él te guiará en todo momento!'
                )}
              </p>
              
              <button
                onClick={handleAcceptModal}
                id="btn-accept-modal"
                className="w-full bg-gradient-to-r from-brand-red to-brand-red-light text-white font-bold py-3 px-6 rounded-xl cursor-pointer hover:shadow-lg hover:shadow-brand-red/20 active:scale-[0.98] transition-all transform duration-200"
              >
                {t('Got it', 'Entendido')}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Floating 'Little Tech' Waving Bot Interface Panel */}
      <AnimatePresence>
        {showTrigger && !isOpen && (
          <motion.div
            initial={{ y: 150, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 150, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            id="little-tech-trigger"
            onClick={() => setIsOpen(true)}
            className="fixed bottom-[84px] right-6 z-40 w-[275px] bg-[#0c0f16]/90 hover:bg-[#121622]/95 backdrop-blur-lg border border-white/10 hover:border-cyan-500/40 p-4 rounded-[1.25rem] shadow-[0_24px_48px_rgba(0,0,0,0.8)] cursor-pointer group active:scale-98 transition-all duration-300"
          >
            {/* Top Text message */}
            <p className="text-[12px] text-slate-200 text-left leading-normal font-sans tracking-wide mb-3">
              {t('Hi! I am here for any questions about RM Technologies. 👋', '¡Hola! Estoy aquí para cualquier pregunta sobre RM Technologies. 👋')}
            </p>

            {/* Waving Robot Character representation (White and Cyan) */}
            <div className="relative h-[115px] flex items-center justify-center overflow-hidden">
              <svg width="110" height="110" viewBox="0 0 100 100" className="drop-shadow-[0_0_12px_rgba(6,182,212,0.4)]">
                <style>{`
                  @keyframes hover-bot {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-3px); }
                    100% { transform: translateY(0px); }
                  }
                  @keyframes wave-hand {
                    0% { transform: rotate(0deg); transform-origin: 75% 42%; }
                    50% { transform: rotate(-18deg); transform-origin: 75% 42%; }
                    100% { transform: rotate(0deg); transform-origin: 75% 42%; }
                  }
                  .anim-bot-body { animation: hover-bot 2.8s ease-in-out infinite; }
                  .anim-bot-hand { animation: wave-hand 1.4s ease-in-out infinite; }
                `}</style>
                <g className="anim-bot-body">
                  <line x1="50" y1="22" x2="50" y2="14" stroke="#06b6d4" strokeWidth="2.5" />
                  <circle cx="50" cy="13" r="2.5" fill="#a855f7" className="animate-pulse" />
                  <rect x="46" y="32" width="8" height="4" rx="2" fill="#475569" />
                  <rect x="32" y="16" width="36" height="17" rx="6" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
                  <rect x="36" y="19" width="28" height="11" rx="4" fill="#0c101a" />
                  <ellipse cx="44" cy="24" rx="1.8" ry="2.2" fill="#06b6d4" />
                  <ellipse cx="56" cy="24" rx="1.8" ry="2.2" fill="#06b6d4" />
                  <path d="M 47 27 Q 50 28.5 53 27" fill="none" stroke="#06b6d4" strokeWidth="1.2" strokeLinecap="round" />
                  <rect x="33" y="36" width="34" height="30" rx="8" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
                  <rect x="38" y="41" width="24" height="20" rx="4" fill="#090d16" />
                  <circle cx="50" cy="51" r="5" fill="#9e1a2a" />
                  <text x="50" y="53.5" fontSize="6" fontWeight="bold" fill="#06b6d4" textAnchor="middle" fontFamily="sans-serif">RM</text>
                  <path d="M 32 41 Q 23 44 26 53" fill="none" stroke="#cbd5e1" strokeWidth="4.5" strokeLinecap="round" />
                  <path className="anim-bot-hand" d="M 68 41 Q 78 35 74 24" fill="none" stroke="#cbd5e1" strokeWidth="4.5" strokeLinecap="round" />
                  <circle className="anim-bot-hand" cx="74" cy="22" r="3" fill="#06b6d4" />
                  <path d="M 44 66 L 56 66 L 50 78 Z" fill="url(#bot-thruster-glow-bot)" />
                  <defs>
                    <linearGradient id="bot-thruster-glow-bot" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
                      <stop offset="50%" stopColor="#a855f7" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#9e1a2a" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </g>
              </svg>
            </div>

            {/* Glassmorphism CTA Button */}
            <div className="mt-2.5 w-full bg-white/5 border border-white/10 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/30 py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-slate-100 text-[13px] font-bold tracking-wide transition-all duration-300">
              <MessageSquare className="w-4 h-4 text-cyan-400" />
              <span>Little Tech</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Interactive WebGL-Connected AI Chatbox Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: 200, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 200, opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            id="chatbox-window"
            className="fixed bottom-[84px] right-6 w-[92vw] sm:w-[360px] h-[490px] bg-[#0c101b]/95 backdrop-blur-md border border-cyan-500/30 rounded-2xl shadow-2xl z-40 flex flex-col overflow-hidden text-slate-200"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-brand-dark via-brand-surface to-brand-dark px-4 py-3.5 border-b border-brand-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className={`w-2.5 h-2.5 ${isDevMode ? 'bg-amber-500 shadow-[0_0_8px_#f59e0b]' : 'bg-green-500 shadow-[0_0_8px_#22c55e]'} rounded-full`}></div>
                  <div className={`absolute inset-0 w-2.5 h-2.5 ${isDevMode ? 'bg-amber-500' : 'bg-green-500'} rounded-full animate-ping opacity-60`}></div>
                </div>
                <div>
                  <span className="text-white font-semibold text-sm tracking-wide flex items-center gap-1.5">
                    Little Tech AI
                    {isDevMode && <ShieldCheck className="w-3.5 h-3.5 text-amber-500" title="Developer Mode Licensed" />}
                  </span>
                  <p className="text-[10px] text-cyan-400 font-mono">
                    {isDevMode ? t('ADVANCED DEV', 'MODO DESARROLLADOR') : t('ONLINE', 'EN LÍNEA')}
                  </p>
                </div>
              </div>
              
              <button
                id="btn-close-chat"
                onClick={() => {
                  setIsOpen(false);
                  setTimeout(() => setShowTrigger(true), 100);
                }}
                className="text-slate-400 hover:text-white hover:bg-white/5 p-1 rounded-lg cursor-pointer transition-colors"
                aria-label="Minimizar chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages Container */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 flex flex-col">
              {messages.map((msg, index) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={index}
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs font-sans leading-relaxed ${
                      isUser
                        ? 'self-end bg-brand-red text-white ml-auto rounded-tr-none'
                        : msg.content.includes('[MODO DESARROLLADOR ACTIVO]') || msg.content.includes('[DEVELOPER MODE ACTIVE]')
                        ? 'self-start bg-amber-500/10 border border-amber-500/30 text-amber-200 mr-auto rounded-tl-none font-mono'
                        : 'self-start bg-slate-900/60 border border-brand-border text-slate-200 mr-auto rounded-tl-none'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">
                      {msg.content.split('**').map((part, i) => i % 2 === 1 ? <strong key={i} className="text-cyan-400 font-bold">{part}</strong> : part)}
                    </p>
                  </div>
                );
              })}

              {/* Pulsing loading indicator */}
              {isLoading && (
                <div className="self-start bg-slate-900/60 border border-brand-border text-slate-200 mr-auto rounded-2xl rounded-tl-none px-4 py-3 text-xs flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Action Bar */}
            <div className="p-3 border-t border-brand-border bg-[#080c14]/80 flex gap-2">
              <input
                type="text"
                id="chat-input"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder={t('Type your question here, buddy...', 'Escribe tu duda aquí, compadre...')}
                className="flex-1 bg-brand-surface border border-brand-border focus:border-cyan-500/50 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 outline-none transition-colors"
                disabled={isLoading}
              />
              <button
                id="btn-send-message"
                onClick={handleSendMessage}
                disabled={isLoading || !inputValue.trim()}
                className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-800 disabled:text-slate-600 text-brand-dark font-bold px-3.5 rounded-xl flex items-center justify-center cursor-pointer active:scale-95 transition-all transform duration-150"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
