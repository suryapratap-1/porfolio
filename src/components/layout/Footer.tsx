import React from 'react';
import { portfolioData } from '../../data/portfolio';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-white/5 bg-black relative z-10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h3 className="font-sans font-bold text-xl text-white tracking-tight">{portfolioData.personalInfo.name}</h3>
          <p className="text-sm font-sans text-zinc-500 mt-1">{portfolioData.personalInfo.tagline}</p>
        </div>
        
        <div className="flex flex-col items-center md:items-end gap-4">
          <div className="flex gap-6">
            <a href={portfolioData.personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-sm font-sans font-medium text-zinc-500 hover:text-white transition-colors">
              GitHub
            </a>
            <a href={portfolioData.personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm font-sans font-medium text-zinc-500 hover:text-white transition-colors">
              LinkedIn
            </a>
            <a href={portfolioData.personalInfo.twitter} target="_blank" rel="noopener noreferrer" className="text-sm font-sans font-medium text-zinc-500 hover:text-white transition-colors">
              Twitter
            </a>
          </div>
          <p className="text-sm text-zinc-600 font-sans font-medium">
            &copy; {currentYear} • Built with React & Aceternity
          </p>
        </div>
      </div>
    </footer>
  );
};
