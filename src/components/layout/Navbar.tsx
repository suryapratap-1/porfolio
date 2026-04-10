import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import { portfolioData } from '../../data/portfolio';

export const Navbar: React.FC = () => {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 50);
  });

  return (
    <>
      <motion.nav
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: "-100%", opacity: 0 },
        }}
        initial="hidden"
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          scrolled ? 'bg-black/50 backdrop-blur-xl border-b border-white/10 shadow-sm h-16' : 'bg-transparent h-24'
        } flex items-center`}
      >
        <div className="container mx-auto px-6 w-full flex justify-between items-center">
          <Link 
            to="hero" 
            smooth={true} 
            duration={500}
            className="flex items-center gap-2 cursor-pointer z-50"
          >
            <span className="font-sans font-bold text-xl tracking-tight text-white hover:text-zinc-300 transition-colors">
              {portfolioData.personalInfo.name.split(' ')[0]}
            </span>
            <span className="font-sans text-xl text-zinc-500 hidden sm:inline">
              {portfolioData.personalInfo.name.split(' ').slice(1).join(' ')}
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {portfolioData.navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                activeClass="text-white font-semibold"
                className="text-sm font-sans text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <button 
            className="md:hidden text-white z-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <motion.span 
                animate={{ rotate: mobileMenuOpen ? 45 : 0, y: mobileMenuOpen ? 8 : 0 }} 
                className="w-full h-[2px] bg-current block transition-all"
              />
              <motion.span 
                animate={{ opacity: mobileMenuOpen ? 0 : 1 }} 
                className="w-full h-[2px] bg-current block transition-all"
              />
              <motion.span 
                animate={{ rotate: mobileMenuOpen ? -45 : 0, y: mobileMenuOpen ? -8 : 0 }} 
                className="w-full h-[2px] bg-current block transition-all"
              />
            </div>
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-10px" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-10px" }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black flex flex-col justify-center items-center"
          >
            <div className="flex flex-col items-center gap-8">
              {portfolioData.navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.to}
                  spy={true}
                  smooth={true}
                  offset={-60}
                  duration={500}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-3xl font-sans font-bold text-zinc-500 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
