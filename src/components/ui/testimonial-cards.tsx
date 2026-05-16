import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';

interface TeamMember {
  id: number;
  name: string;
  role: string;
  subRole: string;
  image: string;
}

interface TeamCardProps {
  handleShuffle: () => void;
  member: TeamMember;
  position: "front" | "middle" | "back";
  key?: number | string;
}

export function TeamCard({ handleShuffle, member, position }: TeamCardProps) {
  const dragRef = React.useRef(0);
  const isFront = position === "front";

  return (
    <motion.div
      style={{
        zIndex: position === "front" ? "2" : position === "middle" ? "1" : "0"
      }}
      animate={{
        rotate: position === "front" ? "-6deg" : position === "middle" ? "0deg" : "6deg",
        x: position === "front" ? "0%" : position === "middle" ? "33%" : "66%",
        scale: position === "front" ? 1 : position === "middle" ? 0.95 : 0.9,
        opacity: position === "front" ? 1 : position === "middle" ? 0.8 : 0.6,
      }}
      drag={isFront ? "x" : false}
      dragElastic={0.35}
      dragListener={isFront}
      dragConstraints={{
        top: 0,
        left: 0,
        right: 0,
        bottom: 0
      }}
      onDragStart={(e: any) => {
        const clientX = e.clientX || (e.touches && e.touches[0].clientX);
        dragRef.current = clientX;
      }}
      onDragEnd={(e: any) => {
        const clientX = e.clientX || (e.changedTouches && e.changedTouches[0].clientX);
        if (dragRef.current - clientX > 100) {
          handleShuffle();
        }
        dragRef.current = 0;
      }}
      transition={{ type: "spring", damping: 20, stiffness: 300 }}
      className={`absolute left-0 top-0 h-[450px] w-full max-w-[320px] sm:max-w-[350px] select-none flex flex-col rounded-2xl border-2 border-brand-border bg-brand-surface/80 p-0 shadow-2xl backdrop-blur-xl overflow-hidden group ${
        isFront ? "cursor-grab active:cursor-grabbing" : ""
      }`}
    >
      {/* Red Pulse/Glow behind card if front */}
      {isFront && (
        <div className="absolute -inset-1 bg-brand-red opacity-10 blur-2xl group-hover:opacity-20 transition-opacity" />
      )}

      <div className="relative h-full w-full flex flex-col">
        <div className="h-2/3 w-full overflow-hidden">
          <img
            src={member.image}
            alt={member.name}
            className="pointer-events-none h-full w-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-linear-to-t from-brand-dark/90 via-transparent to-transparent opacity-60" />
        </div>

        <div className="p-6 relative">
          <div className="bg-brand-red w-12 h-1 mb-3 shadow-[0_0_10px_rgba(158,26,42,0.5)]" />
          <h4 className="text-xl font-bold text-white mb-1">{member.name}</h4>
          <p className="text-brand-red font-mono uppercase tracking-widest text-[10px] font-bold mb-2">
            {member.role}
          </p>
          <p className="text-slate-400 text-sm italic line-clamp-2">
            "{member.subRole}"
          </p>
        </div>
      </div>
      
      {/* Help tooltip on front card */}
      {isFront && (
        <div className="absolute top-4 right-4 bg-brand-dark/50 backdrop-blur-md px-2 py-1 rounded text-[10px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
          Swipe left to shuffle
        </div>
      )}
    </motion.div>
  );
}

export function TeamShuffleCards() {
  const { t } = useLanguage();
  const [positions, setPositions] = React.useState<("front" | "middle" | "back")[]>(["front", "middle", "back"]);

  const teamMembers: TeamMember[] = [
    {
      id: 1,
      name: "Ana Elizabeth Reyna",
      role: t("Sales Manager — North America SE", "Gerente de Ventas — Norteamérica SE"),
      subRole: t("Engineering Intelligent Business Experiences", "Ingeniería de Experiencias de Negocias Inteligentes"),
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: 2,
      name: "Rodrigo Morales",
      role: t("Executive Lead", "Líder Ejecutivo"),
      subRole: t("Transforming logistics through modular AI architectures.", "Transformando la logística a través de arquitecturas de IA modulares."),
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: 3,
      name: "Dante Valenzuela",
      role: t("Strategic Innovation", "Innovación Estratégica"),
      subRole: t("Building scalable cloud infrastructures for global markets.", "Construyendo infraestructuras de nube escalables para mercados globales."),
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600"
    }
  ];

  const handleShuffle = () => {
    setPositions((prev) => {
      const newPositions = [...prev];
      const last = newPositions.pop()!;
      newPositions.unshift(last);
      return newPositions;
    });
  };

  return (
    <div className="relative w-full h-[550px] flex items-center justify-center overflow-visible">
      <div className="relative w-full max-w-[350px] h-[450px]">
        {teamMembers.map((member, index) => (
          <TeamCard
            key={member.id}
            member={member}
            handleShuffle={handleShuffle}
            position={positions[index]}
          />
        ))}
      </div>
      
      {/* Background hint */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2 text-slate-500 text-xs font-mono uppercase tracking-widest animate-pulse">
        <span>Click or Drag cards to explore our team</span>
      </div>
    </div>
  );
}
