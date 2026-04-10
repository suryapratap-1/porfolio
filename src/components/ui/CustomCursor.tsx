import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, MotionValue } from 'framer-motion';

const TailDot = ({ index, mouseX, mouseY, isVisible }: { index: number, mouseX: MotionValue<number>, mouseY: MotionValue<number>, isVisible: boolean }) => {
  // Stagger the spring physics exponentially based on position in the tail
  const springX = useSpring(mouseX, { damping: 15 + index * 2, stiffness: 400, mass: 0.1 + index * 0.1 });
  const springY = useSpring(mouseY, { damping: 15 + index * 2, stiffness: 400, mass: 0.1 + index * 0.1 });

  // Shrink the size as the tail gets further away
  const size = Math.max(0.5, 3 - index * 0.2); // starting from 3px down to 0.5px
  // Fade out the light the further back it is
  const opacity = Math.max(0.01, 1 - index * 0.08);

  return (
    <motion.div
      className="fixed top-0 left-0 bg-white rounded-full pointer-events-none z-[99998]"
      style={{
        x: springX,
        y: springY,
        width: `${size * 0.25}rem`, // converting to rem roughly matching w-3 etc
        height: `${size * 0.25}rem`,
        translateX: '-50%',
        translateY: '-50%',
        filter: `blur(${Math.max(0.5, 2 - index * 0.1)}px)`, // Softer blur at the end of the tail
      }}
      animate={{ opacity: isVisible ? opacity : 0 }}
    />
  );
};

export const CustomCursor: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Core sharp leading star
  const headX = useSpring(mouseX, { damping: 15, stiffness: 600, mass: 0.05 });
  const headY = useSpring(mouseY, { damping: 15, stiffness: 600, mass: 0.05 });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY, isVisible]);

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  // Generate 12 dots for a gorgeous, unbroken shooting star tail
  const tailDots = Array.from({ length: 12 }).map((_, i) => i + 1);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 bg-white rounded-full pointer-events-none z-[100000]"
        style={{ x: headX, y: headY, translateX: '-50%', translateY: '-50%', boxShadow: '0 0 10px 2px rgba(255,255,255,0.8)' }}
        animate={{ opacity: isVisible ? 1 : 0 }}
      />
      
      {tailDots.map(index => (
        <TailDot key={index} index={index} mouseX={mouseX} mouseY={mouseY} isVisible={isVisible} />
      ))}
    </>
  );
};
