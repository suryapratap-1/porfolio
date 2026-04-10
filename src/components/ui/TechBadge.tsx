import React from 'react';
import { motion } from 'framer-motion';

interface TechBadgeProps {
  name: string;
  color?: string;
  className?: string;
}

export const TechBadge: React.FC<TechBadgeProps> = ({ name, color, className = '' }) => {
  return (
    <span 
      className={`px-3 py-1 text-xs rounded-full border bg-background-secondary text-text-secondary ${className}`}
      style={{ 
        borderColor: 'rgba(0,0,0,0.08)',
      }}
    >
      {name}
    </span>
  );
};
