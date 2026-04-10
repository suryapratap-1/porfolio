import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../ui/SectionHeader';
import { portfolioData } from '../../data/portfolio';
import { Meteors } from '../ui/meteors';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Message mock sent! In production connect this to Formspree or an email lambda.");
      setFormState({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-32 bg-background-primary relative overflow-hidden">
      <Meteors number={25} />
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-background-secondary to-transparent z-10" />
      
      <div className="container mx-auto px-6 relative z-20">
        <SectionHeader label={portfolioData.contact.label} title={portfolioData.contact.title} align="center" />
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-5xl mx-auto flex flex-col md:flex-row gap-16 mt-16"
        >
          {/* Left Info */}
          <div className="w-full md:w-1/2 flex flex-col justify-start">
            <h3 className="text-3xl font-bold text-white mb-6 tracking-tight">Reach Out directly.</h3>
            
            <p className="text-zinc-400 leading-relaxed mb-12 text-lg">
              {portfolioData.personalInfo.availableForFreelance 
                ? portfolioData.contact.availabilityTrue
                : portfolioData.contact.availabilityFalse}
            </p>

            <div className="flex flex-col gap-8">
              <a href={`mailto:${portfolioData.personalInfo.email}`} className="flex items-center gap-6 group bg-black/40 border border-white/5 p-4 rounded-2xl backdrop-blur-sm">
                <div className="w-14 h-14 rounded-2xl border border-white/10 flex items-center justify-center bg-zinc-900 group-hover:bg-white/10 transition-all">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-zinc-500 group-hover:text-white transition-colors"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                </div>
                <div className="flex flex-col">
                  <span className="font-sans font-semibold text-sm text-zinc-300 mb-1">Email Address</span>
                  <span className="text-zinc-500 group-hover:text-white transition-colors">{portfolioData.personalInfo.email}</span>
                </div>
              </a>

              <div className="flex items-center gap-6 group bg-black/40 border border-white/5 p-4 rounded-2xl backdrop-blur-sm">
                <div className="w-14 h-14 rounded-2xl border border-white/10 flex items-center justify-center bg-zinc-900">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-zinc-500"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                </div>
                <div className="flex flex-col">
                  <span className="font-sans font-semibold text-sm text-zinc-300 mb-1">Location</span>
                  <span className="text-zinc-500">{portfolioData.personalInfo.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="w-full md:w-1/2">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 bg-zinc-950 p-10 rounded-[2rem] border border-white/10 shadow-[0_0_40px_-15px_rgba(255,255,255,0.1)] relative overflow-hidden">
               <div className="absolute inset-0 pointer-events-none" />
               <div className="relative z-10 flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-semibold text-zinc-300">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required 
                    value={formState.name}
                    onChange={handleChange}
                    className="bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-white/50 transition-colors font-sans placeholder-zinc-700"
                    placeholder="John Doe"
                  />
                </div>
                <div className="flex flex-col gap-2 mb-4">
                  <label htmlFor="message" className="text-sm font-semibold text-zinc-300">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    required 
                    rows={4}
                    value={formState.message}
                    onChange={handleChange}
                    className="bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-white/50 transition-colors font-sans resize-none placeholder-zinc-700"
                    placeholder="Let's build something next-gen..."
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl font-bold tracking-wide text-black bg-white hover:bg-zinc-200 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
                >
                  {isSubmitting ? 'Transmitting...' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
