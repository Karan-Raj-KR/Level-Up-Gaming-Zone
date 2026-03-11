
import { motion } from 'framer-motion';

const feedbacks = [
  {
    text: "TOTAL ANARCHY. THE VR DEPTH IS DISORIENTING IN THE BEST WAY. SYSTEM STABLE.",
    initials: "R.S",
    name: "RAHUL_S",
    tier: "TIER_03_USER",
    theme: "primary"
  },
  {
    text: "THE INDUSTRIAL VIBE IS RAW. STAFF OPERATE WITH SURGICAL PRECISION. RECOMMENDED.",
    initials: "A.G",
    name: "ANJALI_G",
    tier: "TIER_05_USER",
    theme: "warning"
  },
  {
    text: "HIGH FIDELITY GAMING. NO LAG. NO MERCY. THE ULTIMATE UNDERGROUND NODE.",
    initials: "V.S",
    name: "VIKRAM_S",
    tier: "TIER_01_USER",
    theme: "primary"
  }
];

const SectionFeedback = () => {
  return (
    <section className="py-24 bg-charcoal border-y-4 border-primary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center mb-16">
          <div className="flex gap-2 mb-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <motion.span 
                key={i}
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-warning warning-glow-yellow text-4xl"
              >
                ★
              </motion.span>
            ))}
          </div>
          <h2 className="text-5xl font-display text-white uppercase font-bold tracking-tight text-center">
            CITIZEN_FEEDBACK_LOOPS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {feedbacks.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -10 }}
              className={`bg-black p-1 border-t-8 shadow-[10px_10px_0px_#1a1a1a] transition-all hover:shadow-[15px_15px_0px_#000] ${item.theme === 'primary' ? 'border-primary' : 'border-warning'}`}
            >
              <div className="p-8 border-2 border-steel h-full flex flex-col justify-between">
                <p className="text-zinc-400 italic font-mono mb-8 text-sm uppercase leading-relaxed">
                  "{item.text}"
                </p>
                
                <div className="flex items-center gap-4 mt-auto">
                  <div className={`h-12 w-12 flex flex-shrink-0 items-center justify-center text-black font-bold text-xl ${item.theme === 'primary' ? 'bg-primary' : 'bg-warning'}`}>
                    {item.initials}
                  </div>
                  <div>
                    <h4 className="font-display text-xl text-white uppercase">{item.name}</h4>
                    <p className={`font-pixel text-xs ${item.theme === 'primary' ? 'text-primary' : 'text-warning'}`}>
                      {item.tier}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectionFeedback;
