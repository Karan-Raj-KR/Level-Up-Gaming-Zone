import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface GlitchTextProps {
  text: string;
  className?: string;
}

const GlitchText: React.FC<GlitchTextProps> = ({ text, className = '' }) => {
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    // Random glitch effect generator
    const interval = setInterval(() => {
      if (Math.random() > 0.8) {
        setGlitch(true);
        setTimeout(() => setGlitch(false), 200);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative inline-block ${className}`}>
      {/* Base text */}
      <span className="relative z-10">{text}</span>
      
      {/* Cyan/Yellow Glitch */}
      <motion.span 
        className="absolute top-0 left-[-2px] text-warning opacity-70 z-0 mix-blend-screen"
        animate={glitch ? { x: [-2, 2, -2], y: [1, -1, 1], opacity: [0.7, 1, 0] } : { opacity: 0 }}
        transition={{ duration: 0.2 }}
        aria-hidden="true"
      >
        {text}
      </motion.span>

      {/* Red Glitch */}
      <motion.span 
        className="absolute top-0 left-[2px] text-primary opacity-70 z-0 mix-blend-screen"
        animate={glitch ? { x: [2, -2, 2], y: [-1, 1, -1], opacity: [0.7, 1, 0] } : { opacity: 0 }}
        transition={{ duration: 0.2 }}
        aria-hidden="true"
      >
        {text}
      </motion.span>
    </div>
  );
};

export default GlitchText;
