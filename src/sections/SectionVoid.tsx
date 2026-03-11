
import { motion } from 'framer-motion';
import Button from '../components/Button';

const SectionVoid = () => {
  return (
    <section className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative border-[12px] border-steel bg-charcoal p-1 md:p-4 overflow-hidden">
          <div className="relative min-h-[500px] flex items-center justify-center text-center p-12 bg-black border-4 border-zinc-800 overflow-hidden group">
            
            {/* Animated Background */}
            <motion.div 
              className="absolute inset-0 bg-[url('/assets/hero-bg.png')] bg-cover bg-center opacity-30 grayscale contrast-150"
              whileHover={{ scale: 1.05, opacity: 0.5, filter: 'grayscale(0%)' }}
              transition={{ duration: 0.8 }}
            />
            
            <div className="relative z-10 max-w-3xl space-y-10">
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 hazard-strip h-6 w-64"></div>
              
              <h2 className="text-7xl md:text-9xl font-display text-white font-black uppercase tracking-tighter leading-none warning-glow mix-blend-difference">
                STRIKE_THE <br/>
                <span className="text-warning italic underline decoration-8 decoration-primary">VOID</span>
              </h2>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-zinc-300 text-xl font-mono uppercase bg-black/80 p-4 inline-block border-x-4 border-steel"
              >
                RAW CONCRETE // INDUSTRIAL SCORING // ZERO MERCY
              </motion.p>
              
              <div className="pt-4">
                <Button variant="white" size="lg">
                  RESERVE_LANE_01
                </Button>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionVoid;
