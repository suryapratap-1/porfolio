import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  type?: 'chars' | 'words';
  delay?: number;
  className?: string;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({ 
  text, 
  type = 'chars', 
  delay = 0, 
  className = '' 
}) => {
  const isChar = type === 'chars';
  const elements = isChar ? text.split('') : text.split(' ');

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: isChar ? 0.05 : 0.12, delayChildren: delay * i },
    }),
  };

  const child = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
    >
      {elements.map((element, index) => (
        <motion.span
          variants={child}
          style={{ display: 'inline-block', marginRight: isChar ? '0' : '0.25em' }}
          key={index}
        >
          {element === ' ' && isChar ? '\u00A0' : element}
        </motion.span>
      ))}
    </motion.div>
  );
};
