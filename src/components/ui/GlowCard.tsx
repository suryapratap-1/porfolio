import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface GlowCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  glowColor?: string;
  className?: string;
}

export const GlowCard: React.FC<GlowCardProps> = ({ 
  children, 
  glowColor = '#000000', 
  className = '',
  ...props 
}) => {
  return (
    <motion.div
      whileHover={{
        y: -3,
        boxShadow: `0 10px 40px rgba(0, 0, 0, 0.06)`,
        borderColor: `rgba(0,0,0,0.1)`,
        transition: { duration: 0.35, ease: 'easeOut' }
      }}
      className={`bg-background-card rounded-2xl border border-border p-6 shadow-sm transition-colors duration-300 ${className}`}
      {...props}
    >
      <div className="relative z-10 h-full">
        {children}
      </div>
    </motion.div>
  );
};
