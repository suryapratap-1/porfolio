import React from 'react';
import { useParticles } from '../../hooks/useParticles';

interface ParticleCanvasProps {
  particleCount?: number;
  color?: string;
  connectionDistance?: number;
  speed?: number;
}

export const ParticleCanvas: React.FC<ParticleCanvasProps> = ({
  particleCount = 100,
  color = '#00FFD1',
  connectionDistance = 150,
  speed = 0.5
}) => {
  const canvasRef = useParticles(particleCount, color, connectionDistance, speed);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0 pointer-events-none opacity-40 mix-blend-screen"
    />
  );
};
