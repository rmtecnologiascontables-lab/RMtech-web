import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, X, Bot, MessageSquare, ArrowUpRight } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function LittleTechBot() {
  const [showModal, setShowModal] = useState(true);
  const [showTrigger, setShowTrigger] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: '¡Hola! Soy **Little Tech**. Estoy listo para platicarte sobre nuestros proyectos de desarrollo de software a medida y soluciones operativas en **RM Technologies**. ¿En qué puedo ayudarte hoy, compadre?'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleAcceptModal = () => {
    setShowModal(false);
    setTimeout(() => {
      setShowTrigger(true);
    }, 450);
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userText = inputValue;
    setInputValue('');
    const updatedMessages = [...messages, { role: 'user', content: userText } as Message];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: updatedMessages,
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
          content: 'Ay compadre, parece que tuvimos un pequeño desfase técnico en mi enrutador. ¡Pero no te preocupes! Cuéntame nuevamente, ¿en qué te puedo asistir hoy?'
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
            className="fixed inset-0 bg-brand-dark/85 backdrop-blur-md z-50 flex items-center justify-center p-4 selection:bg-brand-red/30"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-brand-surface/95 border border-brand-border hover:border-brand-red/30 p-8 rounded-2xl max-w-md w-full text-center shadow-2xl relative overflow-hidden transition-colors"
            >
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-red/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="w-16 h-16 bg-brand-red/10 border border-brand-red/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Bot className="w-8 h-8 text-brand-red" />
              </div>
              
              <h2 className="text-2xl font-display font-bold text-white mb-4 tracking-wide">
                ¡Bienvenido a <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400">RM Technologies</span>!
              </h2>
              <p className="text-slate-400 leading-relaxed mb-6 text-sm">
                Para explorar a fondo nuestros proyectos, metodologías y servicios de ingeniería, te recomendamos usar nuestro asistente inteligente en pantalla. ¡Él te guiará en todo momento!
              </p>
              
              <button
                onClick={handleAcceptModal}
                id="btn-accept-modal"
                className="w-full bg-linear-to-r from-brand-red to-brand-red-light text-white font-bold py-3 px-6 rounded-xl cursor-pointer hover:shadow-lg hover:shadow-brand-red/20 active:scale-[0.98] transition-all transform duration-200"
              >
                Entendido
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Floating 'Little Tech' Waving Bot Interface Panel (Matches the mockup exactly) */}
      <AnimatePresence>
        {showTrigger && !isOpen && (
          <motion.div
            initial={{ y: 150, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 150, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            id="little-tech-trigger"
            onClick={() => setIsOpen(true)}
            className="fixed bottom-[84px] right-6 z-40 w-[275px] bg-[#0c0f16]/90 hover:bg-[#121622]/95 backdrop-blur-lg border border-white/10 hover:border-cyan-500/40 p-4.5 rounded-[1.25rem] shadow-[0_24px_48px_rgba(0,0,0,0.8)] cursor-pointer group active:scale-98 transition-all duration-300"
          >
            {/* Top Text message */}
            <p className="text-[12px] text-slate-200 text-left leading-normal font-sans tracking-wide mb-3">
              ¡Hola! Estoy aquí para cualquier pregunta sobre RM Technologies. 👋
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
                  {/* Glowing purple antenna dot */}
                  <line x1="50" y1="22" x2="50" y2="14" stroke="#06b6d4" strokeWidth="2.5" />
                  <circle cx="50" cy="13" r="2.5" fill="#a855f7" className="animate-pulse" />
                  
                  {/* Silver Neck */}
                  <rect x="46" y="32" width="8" height="4" rx="2" fill="#475569" />
                  
                  {/* Cute curved head */}
                  <rect x="32" y="16" width="36" height="17" rx="6" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
                  <rect x="36" y="19" width="28" height="11" rx="4" fill="#0c101a" />
                  {/* Cyan eyes and smile */}
                  <ellipse cx="44" cy="24" rx="1.8" ry="2.2" fill="#06b6d4" />
                  <ellipse cx="56" cy="24" rx="1.8" ry="2.2" fill="#06b6d4" />
                  <path d="M 47 27 Q 50 28.5 53 27" fill="none" stroke="#06b6d4" strokeWidth="1.2" strokeLinecap="round" />

                  {/* Robot body armor */}
                  <rect x="33" y="36" width="34" height="30" rx="8" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
                  {/* Power shield on screen */}
                  <rect x="38" y="41" width="24" height="20" rx="4" fill="#090d16" />
                  {/* Round RM technologies styled chest crest */}
                  <circle cx="50" cy="51" r="5" fill="#9e1a2a" />
                  <text x="50" y="53.5" fontSize="6" fontWeight="bold" fill="#06b6d4" textAnchor="middle" fontFamily="sans-serif">RM</text>

                  {/* Left hand relaxed */}
                  <path d="M 32 41 Q 23 44 26 53" fill="none" stroke="#cbd5e1" strokeWidth="4.5" strokeLinecap="round" />

                  {/* Right hand waving (Animated) */}
                  <path className="anim-bot-hand" d="M 68 41 Q 78 35 74 24" fill="none" stroke="#cbd5e1" strokeWidth="4.5" strokeLinecap="round" />
                  <circle className="anim-bot-hand" cx="74" cy="22" r="3" fill="#06b6d4" />

                  {/* Thruster engine blast flame */}
                  <path d="M 44 66 L 56 66 L 50 78 Z" fill="url(#bot-thruster-glow)" />
                  <defs>
                    <linearGradient id="bot-thruster-glow" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
                      <stop offset="50%" stopColor="#a855f7" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#9e1a2a" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </g>
              </svg>
            </div>

            {/* Glassmorphism CTA Button with MessageSquare icon */}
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
            className="fixed bottom-[84px] right-6 w-[92vw] sm:w-[360px] h-[490px] bg-brand-surface/95 backdrop-blur-md border border-cyan-500/30 rounded-2xl shadow-2xl z-40 flex flex-col overflow-hidden text-slate-200"
          >
            {/* Header */}
            <div className="bg-linear-to-r from-brand-dark via-brand-surface to-brand-dark px-4 py-3.5 border-b border-brand-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="w-2.5 h-2.5 bg-green-500 rounded-full shadow-[0_0_8px_#22c55e]"></div>
                  <div className="absolute inset-0 w-2.5 h-2.5 bg-green-500 rounded-full animate-ping opacity-60"></div>
                </div>
                <div>
                  <span className="text-white font-semibold text-sm tracking-wide">Little Tech AI</span>
                  <p className="text-[10px] text-cyan-400 font-mono">EN LÍNEA</p>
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
                        : 'self-start bg-slate-900/60 border border-brand-border text-slate-200 mr-auto rounded-tl-none'
                    }`}
                  >
                    <p className="whitespace-pre-line">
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
            <div className="p-3 border-t border-brand-border bg-brand-dark/50 flex gap-2">
              <input
                type="text"
                id="chat-input"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Escribe tu duda aquí, compadre..."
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
