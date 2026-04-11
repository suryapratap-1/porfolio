import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { portfolioData } from '../../data/portfolio';
import { HoverEffect } from '../ui/HoverEffect';
import { CardContainer, CardBody, CardItem } from '../ui/3d-card';

export const Projects: React.FC = () => {
  const featured = portfolioData.projects.filter(p => p.featured);
  const others = portfolioData.projects.filter(p => !p.featured);

  return (
    <section id="projects" className="py-24 bg-black relative">
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader label={portfolioData.projectsInfo.label} title={portfolioData.projectsInfo.title} />

        <div className="flex flex-col gap-12 sm:gap-24 mt-10">
          {featured.map((project, idx) => (
            <div 
              key={project.id}
              className={`flex flex-col relative ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-0 lg:gap-16 lg:items-center`}
            >
              <div className={`w-full lg:w-1/2 relative z-10 ${idx % 2 !== 0 ? 'lg:pl-8' : 'lg:pr-8'}`}>
                <span className="font-mono text-zinc-500 text-sm mb-3 block">{project.type}</span>
                <h3 className="text-4xl font-bold text-white mb-6 tracking-tight">{project.title}</h3>
                
                <div className="bg-zinc-900 border border-white/5 p-6 md:p-8 rounded-2xl mb-8 shadow-2xl relative z-20">
                  <p className="text-zinc-400 leading-relaxed sm:text-lg">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map(t => <span key={t} className="text-xs font-mono text-zinc-400 bg-white/5 border border-white/10 px-3 py-1 rounded-full">{t}</span>)}
                </div>
              </div>

              {/* 3D Card Physics Element */}
              <div className="w-full lg:w-1/2 flex items-center justify-center">
                <CardContainer className="inter-var">
                  <CardBody className="bg-background-secondary relative group/card border-white/[0.1] border w-full max-w-2xl h-auto rounded-xl p-6 shadow-2xl">
                    <CardItem
                      translateZ="50"
                      className="text-xl font-bold text-white"
                    >
                      {project.title}
                    </CardItem>
                    <CardItem
                      as="p"
                      translateZ="60"
                      className="text-neutral-400 text-sm max-w-sm mt-2"
                    >
                      Hover to experience robust 3D CSS layout logic mathematically tied to cursor trajectory.
                    </CardItem>
                    
                    <CardItem translateZ="100" className="w-full mt-4 bg-black/50 border border-white/10 rounded-xl p-8 flex flex-col gap-4">
                      {project.metrics.map(metric => (
                        <div key={metric} className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl flex items-center gap-4">
                          <span className="w-2 h-2 rounded-full bg-zinc-300 animate-pulse" />
                          <span className="font-mono font-medium text-sm text-zinc-300">{metric}</span>
                        </div>
                      ))}
                    </CardItem>
                    
                    <div className="flex justify-between items-center mt-10">
                      <CardItem
                        translateZ={20}
                        as="a"
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 rounded-xl text-xs font-normal text-white"
                      >
                        Try now →
                      </CardItem>
                      <CardItem
                        translateZ={20}
                        as="a"
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 rounded-xl bg-white text-black text-xs font-bold"
                      >
                        Code
                      </CardItem>
                    </div>
                  </CardBody>
                </CardContainer>
              </div>
            </div>
          ))}

          {/* Fluid Grid */}
          <div className="mt-16 border-t border-white/5 pt-16">
            <h4 className="text-3xl font-bold mb-8 text-white">{portfolioData.projectsInfo.moreTitle}</h4>
            <HoverEffect 
              items={others.map(p => ({
                title: p.title,
                description: p.description,
                link: p.github,
                tech: p.tech.slice(0,4)
              }))} 
            />
          </div>

        </div>
      </div>
    </section>
  );
};
