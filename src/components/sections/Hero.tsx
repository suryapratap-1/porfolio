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
            href={portfolioData.personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-black text-white font-semibold rounded-full border border-white/20 hover:bg-white/10 transition-all duration-300"
          >
            {portfolioData.hero.ctaSecondary}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="flex gap-6 mt-12 relative z-20"
        >
          <a 
            href={portfolioData.personalInfo.github} 
            target="_blank" 
            rel="noreferrer"
            className="text-zinc-500 hover:text-white transition-colors p-2 border border-white/5 bg-white/5 rounded-lg hover:border-white/20"
            aria-label="GitHub"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
          </a>
          <a 
            href={portfolioData.personalInfo.linkedin} 
            target="_blank" 
            rel="noreferrer"
            className="text-zinc-500 hover:text-white transition-colors p-2 border border-white/5 bg-white/5 rounded-lg hover:border-white/20"
            aria-label="LinkedIn"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </a>
          <a 
            href={portfolioData.personalInfo.twitter} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-white transition-colors p-2 border border-white/5 bg-white/5 rounded-lg hover:border-white/20"
            aria-label="Twitter"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-zinc-500 hover:text-white transition-colors"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
