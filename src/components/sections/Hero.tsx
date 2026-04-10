import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { Link } from 'react-scroll';
import { SparklesCore } from '../ui/sparkles';
import { TextGenerateEffect } from '../ui/text-generate-effect';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="h-[40rem] md:h-screen w-full bg-black flex flex-col items-center justify-center overflow-hidden rounded-md pt-20">
      
      <div className="w-full absolute inset-0 h-screen">
        <SparklesCore
          id="tsparticlesfullpage"
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={100}
          className="w-full h-full"
          particleColor="#FFFFFF"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <span className="font-mono text-zinc-400 text-sm font-semibold tracking-widest uppercase border border-white/10 bg-white/5 backdrop-blur-md px-6 py-2 rounded-full">
            {portfolioData.hero.label.replace('>', '').trim()}
          </span>
        </motion.div>

        <h1 className="md:text-8xl text-6xl lg:text-9xl font-bold text-center text-white relative z-20 tracking-tight">
          {portfolioData.personalInfo.name}
        </h1>

        <div className="text-xl md:text-2xl text-zinc-400 font-sans mb-12 leading-relaxed font-normal max-w-2xl">
          <TextGenerateEffect words={portfolioData.personalInfo.tagline} />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="flex flex-wrap gap-4 items-center justify-center relative z-20 mt-4"
        >
          <Link
            to="projects"
            smooth={true}
            offset={-80}
            className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 transition-all duration-300 cursor-pointer shadow-[0_0_30px_rgba(255,255,255,0.2)]"
          >
            {portfolioData.hero.ctaPrimary}
          </Link>
          <a
            href="#"
            className="px-8 py-4 bg-black text-white font-semibold rounded-full border border-white/20 hover:bg-white/10 transition-all duration-300"
          >
            {portfolioData.hero.ctaSecondary}
          </a>
        </motion.div>
      </div>
    </section>
  );
};
