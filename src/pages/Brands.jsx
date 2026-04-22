import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import SEOHead from '../components/SEOHead';

const BRANDS = [
  {
    name: 'Blaupunkt',
    category: 'Audio & Entertainment',
    desc: 'German engineering delivering premium sound quality, advanced head units, and powerful components for an immersive experience.',
    tag: 'Premium Audio',
    color: 'from-blue-600 to-blue-400'
  },
  {
    name: 'Pioneer',
    category: 'Audio Systems',
    desc: 'The global standard in car audio. Delivering high-fidelity sound, deep bass, and cutting-edge multimedia receivers.',
    tag: 'Entertainment',
    color: 'from-red-600 to-red-400'
  },
  {
    name: 'Audison',
    category: 'High-End Audio',
    desc: 'Italian passion for supreme sound. Audiophile-grade amplifiers, DSPs, and speakers for the purest acoustic reproduction.',
    tag: 'Audiophile grade',
    color: 'from-gray-700 to-gray-500'
  },
  {
    name: 'Garware',
    category: 'Protection & Films',
    desc: 'Industry leader in Paint Protection Films (PPF) and solar window tints. Offering self-healing technology and superior heat rejection.',
    tag: 'Authorized Studio',
    color: 'from-blue-800 to-blue-600'
  },
  {
    name: 'Aozoom',
    category: 'Lighting Systems',
    desc: 'Pioneers in automotive lighting. High-intensity Bi-LED projectors and laser fog lamps ensuring maximum visibility and safety.',
    tag: 'Authorized Dealer',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    name: '3M',
    category: 'Car Care & Films',
    desc: 'Science applied to automotive care. Premium window films, detailing compounds, and protective solutions.',
    tag: 'Global Standard',
    color: 'from-red-600 to-red-800'
  },
  {
    name: 'Harman Kardon',
    category: 'Luxury Audio',
    desc: 'Bringing concert-quality acoustics to your vehicle cabin with finely tuned, luxury sound systems.',
    tag: 'Luxury Audio',
    color: 'from-gray-900 to-black'
  },
  {
    name: '70Mai',
    category: 'Smart Dashcams',
    desc: 'Intelligent driving safety. High-definition dashcams with ADAS, loop recording, and 24-hour parking surveillance.',
    tag: 'Smart Tech',
    color: 'from-teal-600 to-teal-400'
  },
  {
    name: 'Llumar',
    category: 'Window Films',
    desc: 'World-class window tinting offering unmatched UV protection, glare reduction, and cabin cooling.',
    tag: 'Premium Tints',
    color: 'from-blue-400 to-indigo-500'
  }
];

const Brands = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 120 } }
  };

  return (
    <div className="bg-black min-h-screen text-white pt-24 pb-20 selection:bg-neon selection:text-white relative overflow-hidden">
      <SEOHead
        title="Top Car Modification Brands in Pune | Blaupunkt, Pioneer, Garware, Aozoom & More — CARZTOTAL"
        description="CARZTOTAL is an authorized dealer for the world's best car modification brands in Pune: Blaupunkt, Pioneer, Audison, Harman Kardon, Garware PPF, Aozoom LED, Llumar, 3M, and 70Mai dashcams."
        canonical="https://carztotal.com/brands"
        schema={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          "name": "Authorized Car Modification Brands at CARZTOTAL Pune",
          "url": "https://carztotal.com/brands",
          "numberOfItems": 9,
          "itemListElement": [
            {"@type":"ListItem","position":1,"name":"Blaupunkt — Premium Car Audio"},
            {"@type":"ListItem","position":2,"name":"Pioneer — Car Audio Systems"},
            {"@type":"ListItem","position":3,"name":"Audison — High-End Car Audio"},
            {"@type":"ListItem","position":4,"name":"Garware — PPF & Window Films"},
            {"@type":"ListItem","position":5,"name":"Aozoom — LED & Bi-LED Projectors"},
            {"@type":"ListItem","position":6,"name":"3M — Car Care & Films"},
            {"@type":"ListItem","position":7,"name":"Harman Kardon — Luxury Car Audio"},
            {"@type":"ListItem","position":8,"name":"70Mai — Smart Dashcams"},
            {"@type":"ListItem","position":9,"name":"Llumar — Premium Window Tinting"}
          ]
        }}
      />
      {/* Background gradients */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[10%] left-[5%] w-[600px] h-[600px] bg-electric/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] bg-neon/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-24 pt-10">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 inline-block"
          >
            <span className="px-4 py-1.5 rounded-full border border-neon/40 bg-neon/10 text-neon font-bold text-xs tracking-[0.2em] uppercase backdrop-blur-md">
              Elite Partners
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-6"
          >
            Trusted <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon to-electric">Brands</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg font-medium"
          >
            We only work with the absolute best in the industry. Experience uncompromised quality from global automotive leaders.
          </motion.p>
        </div>

        {/* Brands Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {BRANDS.map((brand, index) => (
            <motion.div
              key={brand.name}
              variants={itemVariants}
              className="group relative bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 hover:border-white/30 transition-all duration-300 overflow-hidden"
            >
              {/* Dynamic hover background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${brand.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-3xl font-black uppercase tracking-wider group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
                    {brand.name}
                  </h3>
                  <span className="bg-white/10 text-white/70 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full whitespace-nowrap">
                    {brand.tag}
                  </span>
                </div>
                
                <p className="text-neon text-xs font-bold uppercase tracking-[0.2em] mb-3">
                  {brand.category}
                </p>
                
                <p className="text-gray-400 font-medium leading-relaxed mb-8">
                  {brand.desc}
                </p>

                <div className="mt-auto">
                  <Link
                    to={`/collection`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-gray-300 uppercase tracking-widest group/link hover:text-white transition-colors"
                  >
                    View Products
                    <ExternalLink size={14} className="group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Brands;
