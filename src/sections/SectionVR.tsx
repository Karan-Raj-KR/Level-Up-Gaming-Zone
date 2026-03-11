import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Zap } from 'lucide-react';
import Button from '../components/Button';

const SectionVR = () => {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);

  return (
    <section ref={ref} className="relative py-24 bg-charcoal overflow-hidden border-y-8 border-steel" id="vr">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center flex-wrap">
        
        <div className="relative group">
          <div className="relative z-10 brutalist-border overflow-hidden bg-black aspect-video flex">
            <motion.div 
              className="absolute inset-0 bg-[url('/assets/vr-bg.png')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700 w-full h-[140%]"
              style={{ y: parallaxY }}
            />
          </div>
          <div className="absolute -top-4 -left-4 hazard-strip w-24 h-8 z-20"></div>
          <div className="absolute -bottom-4 -right-4 hazard-strip w-24 h-8 z-20"></div>
        </div>

        <div className="space-y-8 relative z-10">
          <h3 className="text-warning font-pixel font-bold uppercase tracking-[0.4em] text-sm bg-black inline-block px-2 py-1 border border-zinc-800">
            OVERRIDE_REALITY
          </h3>
          
          <h2 className="text-7xl font-display text-white font-bold uppercase leading-[0.85]">
            VR_PARAGLIDE <br/>
            <span className="text-primary italic">SYSTEMS</span>
          </h2>
          
          <p className="text-zinc-400 text-lg border-l-4 border-steel pl-6 italic font-mono bg-black/40 p-4">
            "EXTRACT YOURSELF FROM THE PHYSICAL MOLD. FLY THROUGH DECONSTRUCTED SKIES WITH SENSORY FEEDBACK THAT DEFIES LOGIC."
          </p>
          
          <div className="grid grid-cols-2 gap-8 pt-4">
            <motion.div 
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-black border-2 border-steel p-4 shadow-[4px_4px_0px_#ffe600] flex flex-col justify-center"
            >
              <span className="text-4xl font-display text-white font-bold block mb-1">360°</span>
              <span className="text-xs uppercase text-zinc-500 font-pixel">TOTAL_SENSORY</span>
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-black border-2 border-steel p-4 shadow-[4px_4px_0px_#ff0000] flex flex-col justify-center"
            >
              <span className="text-4xl font-display text-white font-bold block mb-1">ULTRA_HD</span>
              <span className="text-xs uppercase text-zinc-500 font-pixel">NEURAL_LINK</span>
            </motion.div>
          </div>
          
          <div className="pt-6">
            <Button variant="primary" icon={<Zap className="text-black fill-black" size={24} />}>
              INITIATE_FLIGHT
            </Button>
          </div>
        </div>
      </div>

    </section>
  );
};

export default SectionVR;
