
import { motion } from 'framer-motion';
import { MapPin, Hourglass, Terminal, Map } from 'lucide-react';
import Button from '../components/Button';

const SectionLocation = () => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6" id="location">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-10">
          <h2 className="text-7xl font-display text-white font-black uppercase leading-[0.8]">
            LOCATE_THE <br/>
            <span className="text-primary warning-glow italic">BASE</span>
          </h2>
          
          <div className="space-y-8">
            <motion.div whileHover={{ x: 10 }} className="flex items-start gap-6 border-l-4 border-steel pl-6 py-2 transition-all hover:border-primary">
              <MapPin className="text-primary text-4xl flex-shrink-0" size={36} />
              <div>
                <h4 className="font-display text-2xl text-white uppercase">GEOGRAPHIC_COORDS</h4>
                <p className="text-zinc-500 font-mono text-sm uppercase">1st Floor, No 17/1, Mylasandra, BHEL Layout, BNG_IN</p>
              </div>
            </motion.div>
            
            <motion.div whileHover={{ x: 10 }} className="flex items-start gap-6 border-l-4 border-steel pl-6 py-2 transition-all hover:border-warning">
              <Hourglass className="text-warning text-4xl flex-shrink-0" size={36} />
              <div>
                <h4 className="font-display text-2xl text-white uppercase">OPERATIONAL_WINDOW</h4>
                <p className="text-zinc-500 font-mono text-sm uppercase">1000H - 2300H // DAILY_CYCLE</p>
              </div>
            </motion.div>
            
            <motion.div whileHover={{ x: 10 }} className="flex items-start gap-6 border-l-4 border-steel pl-6 py-2 transition-all hover:border-primary">
              <Terminal className="text-primary text-4xl flex-shrink-0" size={36} />
              <div>
                <h4 className="font-display text-2xl text-white uppercase">COMMS_CHANNEL</h4>
                <p className="text-zinc-500 font-mono text-sm uppercase">+91 91088 85991 // UPLINK@LEVELUP.GZ</p>
              </div>
            </motion.div>
          </div>
          
          <Button variant="primary" size="lg" icon={<Map className="ml-2" />}>
            MAP_ROUTE
          </Button>
        </div>
        
        <div className="brutalist-border h-[450px] relative bg-charcoal overflow-hidden group">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 grayscale group-hover:grayscale-0 bg-[url('/assets/hero-bg.png')] bg-cover bg-center" 
          />
          <div className="absolute inset-0 bg-red-900/20 pointer-events-none mix-blend-multiply"></div>
          
          {/* Radar Scanner Effect inside map */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full shadow-[0_0_20px_#ff0000]">
            <motion.div 
              animate={{ scale: [1, 5, 1], opacity: [0.8, 0, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-primary rounded-full"
            />
          </div>
          
          <div className="absolute top-0 right-0 hazard-strip w-12 h-full"></div>
        </div>
      </div>
    </section>
  );
};

export default SectionLocation;
