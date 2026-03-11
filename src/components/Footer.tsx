
import { Skull, Radio, Video, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black border-t-8 border-steel py-20 font-mono">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16">
        
        <div className="col-span-1 md:col-span-1 space-y-8">
          <div className="flex items-center gap-3">
            <Skull className="text-primary" size={40} />
            <h2 className="text-4xl font-display font-bold text-white uppercase italic">Levelup</h2>
          </div>
          <p className="text-zinc-600 text-xs uppercase leading-relaxed border-l-2 border-zinc-800 pl-4">
            DECONSTRUCTING ENTERTAINMENT. PROVIDING RAW GAMING EXPERIENCES FOR THE UNFILTERED MIND. ACCESS GRANTED.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="h-12 w-12 border-2 border-steel flex items-center justify-center text-zinc-500 hover:text-primary hover:border-primary transition-all bg-charcoal group">
              <Radio className="group-hover:scale-110 transition-transform" />
            </a>
            <a href="#" className="h-12 w-12 border-2 border-steel flex items-center justify-center text-zinc-500 hover:text-primary hover:border-primary transition-all bg-charcoal group">
              <Video className="group-hover:scale-110 transition-transform" />
            </a>
            <a href="#" className="h-12 w-12 border-2 border-steel flex items-center justify-center text-zinc-500 hover:text-primary hover:border-primary transition-all bg-charcoal group">
              <Globe className="group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </div>
        
        <div className="space-y-8">
          <h4 className="font-display text-2xl text-white uppercase tracking-tighter">NAV_TREE</h4>
          <ul className="space-y-4">
            <li><a href="#games" className="text-zinc-500 hover:text-primary transition-colors text-xs uppercase hover:tracking-widest duration-300">[ GAMES_INDEX ]</a></li>
            <li><a href="#vr" className="text-zinc-500 hover:text-primary transition-colors text-xs uppercase hover:tracking-widest duration-300">[ VR_VOID ]</a></li>
            <li><a href="#gallery" className="text-zinc-500 hover:text-primary transition-colors text-xs uppercase hover:tracking-widest duration-300">[ GALLERY_INTEL ]</a></li>
            <li><a href="#location" className="text-zinc-500 hover:text-primary transition-colors text-xs uppercase hover:tracking-widest duration-300">[ BASE_LOC ]</a></li>
          </ul>
        </div>
        
        <div className="space-y-8">
          <h4 className="font-display text-2xl text-white uppercase tracking-tighter">PROTOCOLS</h4>
          <ul className="space-y-4">
            <li><a href="#" className="text-zinc-500 hover:text-warning transition-colors text-xs uppercase hover:tracking-widest duration-300">[ BOWLING_LOGS ]</a></li>
            <li><a href="#" className="text-zinc-500 hover:text-warning transition-colors text-xs uppercase hover:tracking-widest duration-300">[ PRO_ARENA ]</a></li>
            <li><a href="#" className="text-zinc-500 hover:text-warning transition-colors text-xs uppercase hover:tracking-widest duration-300">[ SQUAD_PACKS ]</a></li>
            <li><a href="#" className="text-zinc-500 hover:text-warning transition-colors text-xs uppercase hover:tracking-widest duration-300">[ CORP_TAKEOVER ]</a></li>
          </ul>
        </div>
        
        <div className="space-y-8">
          <h4 className="font-display text-2xl text-white uppercase tracking-tighter">UPLINK_SUB</h4>
          <p className="text-zinc-600 text-xs uppercase">JOIN THE CELL FOR INTEL UPDATES.</p>
          <div className="flex flex-col gap-4">
            <input 
              type="email" 
              placeholder="EMAIL_ADDR" 
              className="bg-charcoal border-4 border-steel text-white px-4 py-3 w-full focus:border-primary focus:ring-0 uppercase font-pixel text-xs outline-none transition-colors"
            />
            <button className="bg-warning text-black py-3 px-6 font-display text-xl uppercase hover:bg-white transition-colors border-2 border-black active:scale-95 duration-200">
              EXECUTE_SUB
            </button>
          </div>
        </div>
        
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-10 border-t-2 border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-zinc-700 text-[10px] uppercase font-pixel tracking-widest">© 2024 LEVELUP_GZ // SYSTEM_VER_4.0.2</p>
        <div className="flex gap-10 text-[10px] text-zinc-700 uppercase font-pixel">
          <a href="#" className="hover:text-primary transition-colors">PRIVACY_OVERRIDE</a>
          <a href="#" className="hover:text-primary transition-colors">TERMS_OF_ENGAGEMENT</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
