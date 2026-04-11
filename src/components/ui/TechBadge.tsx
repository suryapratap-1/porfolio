interface TechBadgeProps {
  name: string;
  className?: string;
}

export const TechBadge = ({ name, className = '' }: TechBadgeProps) => {
  return (
    <span 
      className={`px-3 py-1 text-xs rounded-full border bg-background-secondary text-text-secondary ${className}`}
      style={{ 
        borderColor: 'rgba(0,0,0,0.08)',
      }}
    >
      {name}
    </span>
  );
};
