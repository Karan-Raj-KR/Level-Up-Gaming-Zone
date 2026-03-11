
import { motion } from 'framer-motion';

const SectionGallery = () => {
  const images = [
    { src: '/assets/gallery_1.png', classes: 'h-[500px] row-span-2 brutalist-border' },
    { src: '/assets/gallery_2.png', classes: 'h-[240px] brutalist-border-yellow' },
    { src: '/assets/hero-bg.png', classes: 'h-[240px] col-span-2 brutalist-border' },
    { src: '/assets/bowling-bg.png', classes: 'h-[240px] brutalist-border-yellow' },
    { src: '/assets/arcade-bg.png', classes: 'h-[240px] brutalist-border' },
    { src: '/assets/vr-bg.png', classes: 'h-[240px] brutalist-border-yellow' },
  ];

  return (
    <section className="py-24 max-w-full mx-auto px-6 bg-background" id="gallery">
      <div className="flex items-center gap-8 mb-16 overflow-hidden">
        <h2 className="text-6xl font-display text-white font-bold uppercase whitespace-nowrap">ARENA_INTEL</h2>
        <div className="h-2 w-full bg-steel"></div>
        <div className="hazard-strip h-8 w-32 flex-shrink-0"></div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {images.map((img, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            whileHover={{ scale: 1.02, zIndex: 10 }}
            className={`bg-cover bg-center grayscale hover:grayscale-0 transition-all cursor-crosshair ${img.classes}`}
            style={{ backgroundImage: `url(${img.src})` }}
          />
        ))}
      </div>
    </section>
  );
};

export default SectionGallery;
