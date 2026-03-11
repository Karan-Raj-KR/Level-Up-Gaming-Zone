import { Gamepad2, Eye, Joystick, Monitor, Target } from 'lucide-react';
import GameCard from '../components/GameCard';

const SectionGames = () => {
  return (
    <section className="max-w-full mx-auto px-6 py-24 bg-black relative z-10" id="games">
      <div className="flex flex-col md:flex-row md:items-start justify-between mb-20 gap-8 border-l-8 border-warning pl-8">
        <div className="space-y-4">
          <h3 className="text-warning font-pixel uppercase tracking-[0.5em] text-sm">SECTOR_INDEX</h3>
          <h2 className="text-6xl font-display text-white font-bold uppercase warning-glow">CHOOSE YOUR WEAPON</h2>
        </div>
        <p className="text-zinc-500 max-w-md font-mono text-sm leading-relaxed border-t border-zinc-800 pt-4">
          [DATA_ERROR]: NORMALITY NOT FOUND. ACCESSING HIGH-INTENSITY ENTERTAINMENT NODES. PREPARE FOR SENSORY OVERLOAD.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10" style={{ perspective: '1000px' }}>
        <GameCard 
          title="BOWLING" 
          subtitle="12_LANES // KINETIC_FORCE" 
          icon={<Gamepad2 size={48} />}
          bgImage="/assets/bowling-bg.png"
          theme="primary"
        />
        <GameCard 
          title="VR_VOID" 
          subtitle="VIRTUAL_COLLAPSE // 4K_MIND_BEND" 
          icon={<Eye size={48} />}
          bgImage="/assets/vr-bg.png"
          theme="warning"
        />
        <GameCard 
          title="REBEL_ARCADE" 
          subtitle="RETRO_FUTURISM // 50_STATIONS" 
          icon={<Joystick size={48} />}
          bgImage="/assets/arcade-bg.png"
          theme="primary"
        />
        <GameCard 
          title="PS5_LOUNGE" 
          subtitle="NEXT_GEN // CO_OP_ELITE" 
          icon={<Monitor size={48} />}
          bgImage="/assets/arcade-bg.png"
          theme="warning"
        />
        <GameCard 
          title="CRICKET_NETS" 
          subtitle="SIMULATOR // PRO_STRIKE" 
          icon={<Target size={48} />}
          bgImage="/assets/hero-bg.png"
          theme="primary"
        />
      </div>
    </section>
  );
};

export default SectionGames;
