import { motion, useScroll, useTransform } from 'framer-motion';
import { Skull, FastForward, PlaySquare } from 'lucide-react';

// Custom components
import Cursor from './components/Cursor';
import Button from './components/Button';
import GlitchText from './components/GlitchText';
import Footer from './components/Footer';

// Sections
import SectionGames from './sections/SectionGames';
import SectionVR from './sections/SectionVR';
import SectionVoid from './sections/SectionVoid';
import SectionGallery from './sections/SectionGallery';
import SectionFeedback from './sections/SectionFeedback';
import SectionLocation from './sections/SectionLocation';



function App() {
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  
  return (
    <div className="relative bg-background text-zinc-100 font-mono min-h-screen selection:bg-primary selection:text-white overflow-x-hidden industrial-grid">
      <Cursor />

      {/* HEADER */}
      <header className="sticky top-0 z-40 w-full bg-black/90 backdrop-blur-md border-b-4 border-steel px-6 md:px-10 py-4 h-[80px]">
        <div className="mx-auto flex max-w-full items-center justify-between h-full">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-1 text-black">
              <Skull size={32} />
            </div>
            <h2 className="text-3xl font-display tracking-tight text-white uppercase font-bold">
              Levelup <span className="text-primary italic">Zone</span>
            </h2>
          </div>
          
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#games" className="text-sm font-bold hover:text-primary transition-colors uppercase tracking-tighter border-b-2 border-transparent hover:border-primary">[ GAMES ]</a>
            <a href="#vr" className="text-sm font-bold hover:text-warning transition-colors uppercase tracking-tighter border-b-2 border-transparent hover:border-warning">[ VR_VOID ]</a>
            <a href="#gallery" className="text-sm font-bold hover:text-primary transition-colors uppercase tracking-tighter border-b-2 border-transparent hover:border-primary">[ GALLERY ]</a>
            <a href="#location" className="text-sm font-bold hover:text-warning transition-colors uppercase tracking-tighter border-b-2 border-transparent hover:border-warning">[ FIND_US ]</a>
          </nav>
          
          <div className="flex items-center gap-4">
            <Button variant="primary" size="sm">BOOK_PHASE_01</Button>
          </div>
        </div>
      </header>

      <main className="flex-1 relative z-10 w-full">
        {/* HERO SECTION */}
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 py-20 scanline overflow-hidden w-full m-0">
          <div className="absolute inset-0 z-0 overflow-hidden w-full">
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/80 z-10"></div>
            <motion.div 
              style={{ y: yBg }}
              className="absolute -top-[10%] -bottom-[10%] left-0 right-0 w-full bg-[url('/assets/hero-bg.png')] bg-cover bg-center grayscale contrast-150 brightness-50" 
            />
            <div className="absolute top-0 left-0 w-full h-2 hazard-strip"></div>
            <div className="absolute bottom-0 left-0 w-full h-2 bg-primary"></div>
          </div>
          
          <div className="relative z-10 text-center space-y-4 max-w-5xl mx-auto flex flex-col items-center mt-[-80px]">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1 border-2 border-primary bg-black text-primary font-pixel text-sm uppercase tracking-widest mb-4 shadow-[4px_4px_0px_#ff0000]"
            >
              SYSTEM STATUS: CRITICAL // FUN OVERLOAD
            </motion.div>
            
            <GlitchText text="LEVEL UP" className="text-[clamp(4rem,10vw,8rem)] font-display font-black text-white tracking-tighter uppercase leading-[0.85] mb-0 mix-blend-difference" />
            <GlitchText text="YOUR CHAOS" className="text-[clamp(4rem,10vw,8rem)] font-display font-black tracking-tighter uppercase leading-[0.85] mb-8 text-warning warning-glow-yellow mix-blend-difference" />
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-zinc-400 text-lg md:text-2xl font-mono uppercase bg-black/80 p-4 border-l-8 border-primary inline-block"
            >
              BOWLING // VR // ARCADE // PS5 // CRICKET
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-10"
            >
              <Button size="lg" variant="primary" icon={<PlaySquare className="ml-2" />}>
                EXECUTE_PLAY
              </Button>
              <Button size="lg" variant="secondary" icon={<FastForward className="ml-2" />}>
                SCAN_GAMES
              </Button>
            </motion.div>
          </div>
        </section>

        {/* SECTIONS */}
        <SectionGames />
        <SectionVR />
        <SectionVoid />
        <SectionGallery />
        <SectionFeedback />
        <SectionLocation />

      </main>

      <Footer />
    </div>
  );
}

export default App;
