import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { portfolioData } from '../../data/portfolio';
import { InfiniteMovingCards } from '../ui/InfiniteMovingCards';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative bg-background-primary flex flex-col items-center justify-center overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 mb-10">
        <SectionHeader label={portfolioData.skills.label} title={portfolioData.skills.title} />
      </div>

      <div className="w-full flex-col flex gap-8 items-center justify-center antialiased">
        <InfiniteMovingCards
          items={portfolioData.skillGroups.slice(0, 3)}
          direction="right"
          speed="slow"
        />
        <InfiniteMovingCards
          items={portfolioData.skillGroups.slice(3, 6)}
          direction="left"
          speed="normal"
        />
      </div>
    </section>
  );
};
