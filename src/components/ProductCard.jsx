import React, { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

const ProductCard = ({ product }) => {
  const { 'Product Name': name, Category: category, 'Price (₹)': price, 'Image URL': imageUrl, Description: description } = product;
  const whatsappMessage = encodeURIComponent(`Hi, I’m interested in ${name} from CARZTOTAL. Can you share more details?`);

  // 3D Tilt Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  const [isHovered, setIsHovered] = useState(false);

  function handleMouse(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  }

  function resetMouse() {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  }

  return (
    <motion.div
      style={{ perspective: 1200 }}
      onMouseMove={handleMouse}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={resetMouse}
      className="h-full relative cursor-pointer group"
    >
      <motion.div
        style={{ 
          rotateX: isHovered ? rotateX : 0, 
          rotateY: isHovered ? rotateY : 0,
          scale: isHovered ? 1.05 : 1
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="bg-[#0a0a0a] rounded-3xl overflow-hidden min-h-[480px] shadow-2xl border border-white/10 flex flex-col relative z-20 group-hover:border-neon/50 group-hover:shadow-[0_0_50px_rgba(255,51,102,0.3)] transition-colors duration-500"
      >
        <div className="relative h-48 md:h-52 overflow-hidden bg-black flex-shrink-0">
          <motion.img
            src={imageUrl || 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80'}
            alt={name}
            className="w-full h-full object-cover"
            animate={{ 
              scale: isHovered ? 1.15 : 1,
              filter: isHovered ? 'contrast(1.2)' : 'contrast(1)'
            }}
            transition={{ duration: 0.6 }}
            loading="lazy"
          />
          {/* Glitch / Color Dodge Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent z-10 py-2" />
          {/* Semi-transparent Overlay as alternative to mix-blend-mode */}
          <motion.div 
            animate={{ opacity: isHovered ? 0.2 : 0 }}
            className="absolute inset-0 bg-gradient-to-tr from-neon to-electric z-10 transition-opacity duration-300" 
          />
          
          <div className="absolute top-4 left-4 z-20">
            <span className="bg-black/60 backdrop-blur-md text-[10px] font-black text-white px-3 py-1.5 rounded-full uppercase tracking-[0.2em] border border-white/10">
              {category || 'Accessory'}
            </span>
          </div>
        </div>
        
        <div className="p-6 flex flex-col flex-grow relative z-20">
          <h3 className="text-2xl font-black text-white mb-2 leading-tight uppercase tracking-wide group-hover:text-neon transition-colors duration-300">{name}</h3>
          <p className="text-gray-400 text-sm mb-4 line-clamp-3 font-medium">{description}</p>
          
          <div className="mt-auto pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <span className="text-electric font-black text-sm md:text-base drop-shadow-[0_0_8px_rgba(0,204,255,0.4)] tracking-wide whitespace-nowrap">
              {price || 'Price on Request'}
            </span>
            <a
              href={`https://wa.me/+917270019019?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="relative overflow-hidden text-[10px] md:text-xs font-black text-white bg-white/5 border border-white/10 hover:border-transparent px-4 py-2 rounded-full uppercase tracking-widest hover:text-black transition-all duration-300 group/btn"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="relative z-10">Inquire</span>
              <div className="absolute inset-0 bg-neon transform translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-in-out z-0"></div>
            </a>
          </div>
        </div>
      </motion.div>
      
      {/* Background Glow Element - Simplified for performance */}
      <motion.div
        animate={{ opacity: isHovered ? 0.5 : 0 }}
        className="absolute inset-4 bg-neon/20 rounded-3xl blur-[20px] z-0 pointer-events-none transition-opacity duration-300"
      />
    </motion.div>
  );
};

export default ProductCard;
