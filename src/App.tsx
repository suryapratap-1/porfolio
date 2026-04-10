import React, { Suspense, lazy, useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { ScrollProgress } from './components/shared/ScrollProgress';
import { Preloader } from './components/ui/Preloader';
import { CustomCursor } from './components/ui/CustomCursor';
import { AnimatePresence } from 'framer-motion';

// Lazy load non-hero sections
const About = lazy(() => import('./components/sections/About').then(module => ({ default: module.About })));
const Skills = lazy(() => import('./components/sections/Skills').then(module => ({ default: module.Skills })));
const Projects = lazy(() => import('./components/sections/Projects').then(module => ({ default: module.Projects })));
const Contact = lazy(() => import('./components/sections/Contact').then(module => ({ default: module.Contact })));

function App() {
  const [loading, setLoading] = useState(true);

  // Lock scrolling while loader is active
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
      // Force scroll to top
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [loading]);

  return (
    <>
      <CustomCursor />
      
      <AnimatePresence mode="wait">
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>
      
      {!loading && (
        <div className="min-h-screen bg-background-primary flex flex-col relative w-full overflow-x-hidden selection:bg-accent-primary/30">
          <ScrollProgress />
          <Navbar />
          
          <main className="flex-grow w-full">
            <Hero />
            
            <Suspense fallback={
              <div className="py-24 flex justify-center items-center">
                <div className="w-8 h-8 rounded-full border-2 border-accent-primary border-t-transparent animate-spin"></div>
              </div>
            }>
              <About />
              <Skills />
              <Projects />
              <Contact />
            </Suspense>
          </main>

          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
