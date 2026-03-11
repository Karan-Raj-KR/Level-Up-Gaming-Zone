import React from 'react';
import { motion } from 'framer-motion';
import { Howl } from 'howler';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'white';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
}

// Interaction sounds
const hoverSound = new Howl({
  src: ['https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3'], // Tech click
  volume: 0.2,
});

const clickSound = new Howl({
  src: ['https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3'], // Heavy mech switch
  volume: 0.5,
});

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '',
  icon,
  onClick
}) => {
  const baseStyles = "font-display uppercase font-bold tracking-tighter flex items-center justify-center transition-all duration-300";
  
  const variants = {
    primary: "bg-primary text-black border-4 border-black hover:bg-warning shadow-[8px_8px_0px_#333] hover:shadow-[4px_4px_0px_#333]",
    secondary: "bg-charcoal text-white border-4 border-steel hover:bg-steel shadow-[8px_8px_0px_#ff0000] hover:shadow-[4px_4px_0px_#ff0000]",
    outline: "bg-transparent text-white border-2 border-steel hover:border-primary hover:text-primary",
    white: "bg-white text-black hover:bg-primary hover:text-white shadow-[10px_10px_0px_#ff0000] hover:shadow-[5px_5px_0px_#ff0000]"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-xl",
    lg: "px-8 py-5 text-2xl w-full sm:w-auto min-w-[250px]"
  };

  const handleHover = () => {
    hoverSound.play();
  };

  const handleClick = () => {
    clickSound.play();
    if (onClick) onClick();
  };

  return (
    <motion.button
      whileHover={{ y: -4, x: -4 }}
      whileTap={{ y: 4, x: 4, scale: 0.98 }}
      onHoverStart={handleHover}
      onClick={handleClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
      {icon && <span className="ml-2">{icon}</span>}
    </motion.button>
  );
};

export default Button;
