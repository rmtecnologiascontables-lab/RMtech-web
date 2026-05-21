import React, { useRef, useState, useEffect } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';
import { cn } from '@/src/lib/utils';

interface MetallicSpotlightTextProps {
  text: string;
  className?: string;
  textClassName?: string;
  spotlightRadius?: number;
}

export const MetallicSpotlightText: React.FC<MetallicSpotlightTextProps> = ({ 
  text, 
  className, 
  textClassName,
  spotlightRadius = 300
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 300 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const { left, top } = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!containerRef.current) return;
    const { left, top } = containerRef.current.getBoundingClientRect();
    const touch = e.touches[0];
    mouseX.set(touch.clientX - left);
    mouseY.set(touch.clientY - top);
  };

  const spotlightMask = useTransform(
    [smoothX, smoothY],
    ([x, y]) => `radial-gradient(circle ${spotlightRadius}px at ${x}px ${y}px, white, transparent)`
  );

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      className={cn("relative group select-none cursor-default overflow-hidden", className)}
    >
      {/* Base Layer: Darker Metallic */}
      <div className={cn("metallic-base", textClassName)}>
        {text}
      </div>

      {/* Spotlight Layer: Bright Metallic */}
      <motion.div 
        className={cn("metallic-spotlight absolute inset-0 pointer-events-none", textClassName)}
        style={{
          maskImage: spotlightMask,
          WebkitMaskImage: spotlightMask,
        }}
      >
        {text}
      </motion.div>

      {/* Glossy Overlay (Optional, for that polished look) */}
      <div className={cn("metallic-gloss absolute inset-0 pointer-events-none opacity-30", textClassName)}>
        {text}
      </div>
    </div>
  );
};
