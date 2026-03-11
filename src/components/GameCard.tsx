import React from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

interface GameCardProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  bgImage: string;
  theme: 'primary' | 'warning';
}

const ROTATION_RANGE = 32.5;
const HALF_ROTATION_RANGE = 32.5 / 2;

const GameCard: React.FC<GameCardProps> = ({ title, subtitle, icon, bgImage, theme }) => {
  const ref = React.useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const xSpring = useSpring(x);
  const ySpring = useSpring(y);

  const transform = useMotionTemplate`rotateX(${xSpring}deg) rotateY(${ySpring}deg)`;



  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();

    const width = rect.width;
    const height = rect.height;

    const mouseX = (e.clientX - rect.left) * ROTATION_RANGE;
    const mouseY = (e.clientY - rect.top) * ROTATION_RANGE;

    const rX = (mouseY / height - HALF_ROTATION_RANGE) * -1;
    const rY = mouseX / width - HALF_ROTATION_RANGE;

    x.set(rX);
    y.set(rY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        transform,
      }}
      className={`relative h-96 w-full rounded-none border-4 bg-charcoal p-2 transition-all duration-300 hover:shadow-[10px_10px_0px] ${theme === 'primary' ? 'border-primary shadow-[#ff0000]' : 'border-warning shadow-[#ffe600]'}`}
    >
      <div
        style={{
          transform: 'translateZ(50px)',
          transformStyle: 'preserve-3d',
        }}
        className="absolute inset-2 bg-black overflow-hidden"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center grayscale hover:grayscale-0 contrast-125 transition-all duration-700 opacity-40 hover:opacity-80"
          style={{ backgroundImage: `url(${bgImage})` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        
        <div 
          style={{ transform: 'translateZ(75px)' }}
          className="absolute bottom-0 left-0 p-8 w-full z-20"
        >
          <div className={`mb-4 text-5xl font-bold ${theme === 'primary' ? 'text-primary' : 'text-warning'}`}>
            {icon}
          </div>
          <h4 className={`text-5xl font-display text-white uppercase tracking-tighter ${theme === 'primary' ? 'warning-glow hover:text-primary' : 'warning-glow-yellow hover:text-warning'} transition-colors`}>
            {title}
          </h4>
          <div className={`h-1 w-0 group-hover:w-full transition-all duration-500 mt-2 ${theme === 'primary' ? 'bg-primary' : 'bg-warning'}`}></div>
          <p className="text-zinc-400 font-pixel text-xs mt-4 uppercase tracking-widest transition-opacity">
            {subtitle}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default GameCard;
