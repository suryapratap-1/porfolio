import React from 'react';

interface SectionHeaderProps {
  label: string;
  title: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ 
  label, 
  title, 
  align = 'left',
  className = ''
}) => {
  return (
    <div className={`mb-16 flex flex-col ${align === 'center' ? 'items-center text-center' : align === 'right' ? 'items-end text-right' : 'items-start text-left'} ${className}`}>
      <div className="flex items-center gap-4 mb-4">
        {align !== 'left' && <div className="h-[2px] w-8 bg-text-secondary" />}
        <span className="font-sans font-semibold text-text-secondary tracking-[0.2em] uppercase text-[12px]">
          {label.replace(/^\d+\.\s*/, '')}
        </span>
        {align !== 'right' && <div className="h-[2px] w-8 bg-text-secondary" />}
      </div>
      <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-text-primary">
        {title}
      </h2>
    </div>
  );
};
