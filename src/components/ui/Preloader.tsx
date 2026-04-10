import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const greetings = [
  "Hello",        // English
  "Bonjour",      // French
  "Hola",         // Spanish
  "Ciao",         // Italian
  "こんにちは",     // Japanese Characters
  "Konnichiwa",   // Japanese Romaji
  "Guten Tag",    // German
  "Olá",          // Portuguese
  "Hallo",        // Dutch
  "Привет",       // Russian
  "Ni Hao",       // Chinese
  "नमस्ते",         // Hindi (Native Script)
  "ନମସ୍କାର",       // Odia (Native Script)
  "Namaste",      // Hindi (Final)
];

export const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [index, setIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (index < greetings.length - 1) {
      // Fast hard snap interval for flipping words
      const timer = setTimeout(() => {
        setIndex((prev) => prev + 1);
      }, 160); // 160ms per word
      return () => clearTimeout(timer);
    } else {
      // Hold on the last word for a second, then finish
      const finalTimer = setTimeout(() => {
        setIsFinished(true);
        setTimeout(onComplete, 800); // Wait for the slide-up animation to finish
      }, 600);
      return () => clearTimeout(finalTimer);
    }
  }, [index, onComplete]);

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: isFinished ? "-100vh" : 0 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }} 
      className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden pointer-events-auto"
    >
      <div className="flex items-center gap-3 md:gap-6 z-10">
        <motion.div 
          animate={{ opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-3 h-3 md:w-4 md:h-4 bg-white rounded-full mt-1"
        />
        <h2 className="text-4xl md:text-6xl text-white font-sans font-bold tracking-tight">
          {greetings[index]}
        </h2>
      </div>
      
      <motion.div 
        animate={{ opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 right-0 w-[50vw] h-[50vw] bg-white/5 rounded-full blur-[100px] pointer-events-none -mb-[25vw] -mr-[25vw]"
      />
    </motion.div>
  );
};
