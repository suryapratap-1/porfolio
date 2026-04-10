import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../ui/SectionHeader';
import { useCountUp } from '../../hooks/useCountUp';
import { portfolioData } from '../../data/portfolio';

const StatItem: React.FC<{ value: number; suffix?: string; label: string; prefix?: string }> = ({ value, suffix = "", label, prefix = "" }) => {
  const { count, ref } = useCountUp(value);
  
  return (
    <div className="flex flex-col p-6 rounded-2xl relative overflow-hidden bg-background-secondary border border-white/[0.05]" ref={ref}>
      <span className="text-4xl md:text-5xl font-mono font-bold text-white mb-3 inline-flex tracking-tight">
        {prefix}{count}{suffix}
      </span>
      <span className="text-sm font-sans text-zinc-500 font-medium uppercase tracking-wide">{label}</span>
    </div>
  );
};

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 tracking-wide bg-black">
      <div className="container mx-auto px-6">
        <SectionHeader label={portfolioData.about.label} title={portfolioData.about.title} />
        
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="w-full lg:w-1/2 flex flex-col gap-6"
          >
            {portfolioData.about.paragraphs.map((p, i) => (
              <p 
                key={i} 
                className="text-lg text-zinc-400 leading-relaxed font-sans" 
                dangerouslySetInnerHTML={{__html: p.replace(/class='[^']*'/g, "className='font-medium text-white'")}} 
              />
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="w-full lg:w-1/2 grid grid-cols-2 gap-4 md:gap-8 rounded-[2rem]"
          >
            {portfolioData.about.stats.map((stat, i) => (
              <StatItem key={i} value={stat.value} prefix={stat.prefix} suffix={stat.suffix} label={stat.label} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
