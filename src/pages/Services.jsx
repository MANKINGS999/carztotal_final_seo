import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Droplets, Zap, Wrench, Music, Sun, Frame } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';

const SERVICES = [
  {
    id: 'paint-protection',
    icon: <Shield size={40} />,
    title: 'Paint Protection (PPF)',
    desc: 'Self-healing Paint Protection Film from top global brands. Shield your car from scratches, rock chips, and UV damage while maintaining a high-gloss finish.',
    features: ['Garware & Clearpro Authorized', 'Self-Healing Tech', '5 to 10 Years Warranty', 'Full Body & Partial Kits'],
    color: 'from-blue-500 to-cyan-400'
  },
  {
    id: 'ceramic-coating',
    icon: <Droplets size={40} />,
    title: '9H Ceramic Coating',
    desc: 'Ultimate liquid armor for your vehicle. Our 9H ceramic coating provides a hydrophobic, self-cleaning surface that enhances gloss and protects the clear coat.',
    features: ['Extreme Hydrophobicity', 'Chemical Resistance', 'Deep Candy Gloss', 'Professional Application'],
    color: 'from-neon to-orange-500'
  },
  {
    id: 'car-audio',
    icon: <Music size={40} />,
    title: 'High-End Car Audio',
    desc: 'Transform your cabin into a concert hall. Complete audio upgrades including component speakers, DSPs, custom subwoofer enclosures, and expert tuning.',
    features: ['Blaupunkt & Pioneer', 'Audison DSP Tuning', 'Custom Enclosures', 'Sound Damping'],
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 'lighting',
    icon: <Zap size={40} />,
    title: 'LED & Projector Lighting',
    desc: 'Command the night with high-intensity lighting retrofits. Bi-LED projectors, laser fog lamps, and custom DRLs for maximum visibility and aggressive aesthetics.',
    features: ['Aozoom Authorized Dealer', 'Bi-LED Projectors', 'Zero Glare Cut-offs', 'Custom DRL Modifications'],
    color: 'from-yellow-400 to-electric'
  },
  {
    id: 'interiors',
    icon: <Wrench size={40} />,
    title: 'Custom Interiors & Leather',
    desc: 'Bespoke interior styling. Upgrade to premium Italian or German crush leather seat covers, custom steering wraps, and 7D matting tailored for your vehicle.',
    features: ['Italian & German Leather', 'OEM Fit & Finish', 'Custom Steering Wraps', 'Ambient Lighting'],
    color: 'from-red-500 to-neon'
  },
  {
    id: 'window-films',
    icon: <Sun size={40} />,
    title: 'Solar Window Tinting',
    desc: 'Premium heat rejection window films. Keep your cabin cool, block 99% of harmful UV rays, and enhance privacy without compromising visibility.',
    features: ['Garware & Llumar', 'High Heat Rejection', 'Glare Reduction', 'RTO Compliant Options'],
    color: 'from-teal-400 to-emerald-500'
  },
  {
    id: 'detailing',
    icon: <Sparkles size={40} />,
    title: 'Pro Detailing Studio',
    desc: 'Comprehensive exterior compounding, polishing, and interior deep-cleaning. We restore the show-car shine to your vehicle, eliminating swirl marks and odors.',
    features: ['Paint Correction', 'Interior Deep Wash', 'Engine Bay Detailing', 'Odor Elimination'],
    color: 'from-indigo-500 to-blue-500'
  },
  {
    id: 'alloys',
    icon: <Frame size={40} />,
    title: 'Premium Alloy Wheels',
    desc: 'Aggressive stance and superior handling. Choose from a wide selection of OEM and aftermarket alloy wheels perfectly sized and offset for your build.',
    features: ['Plati & Neo Wheels', 'OEM Replacements', 'Custom Offsets', 'High Durability'],
    color: 'from-gray-400 to-gray-600'
  }
];

const Services = () => {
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
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <div className="bg-black min-h-screen text-white pt-24 pb-20 selection:bg-neon selection:text-white relative overflow-hidden">
      <SEOHead
        title="Car Modification Services in Pune | PPF, Ceramic Coating, Audio & More — CARZTOTAL"
        description="Explore all premium car modification services at CARZTOTAL Pune: PPF, 9H ceramic coating, Blaupunkt & Pioneer car audio, Aozoom LED projector retrofits, custom leather interiors, Garware window tinting, alloy wheels & professional detailing."
        canonical="https://carztotal.com/services"
        schema={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          "name": "Car Modification Services — CARZTOTAL Pune",
          "url": "https://carztotal.com/services",
          "numberOfItems": 8,
          "itemListElement": [
            {"@type":"ListItem","position":1,"name":"Paint Protection Film (PPF) Pune","url":"https://carztotal.com/services#paint-protection"},
            {"@type":"ListItem","position":2,"name":"9H Ceramic Coating Pune","url":"https://carztotal.com/services#ceramic-coating"},
            {"@type":"ListItem","position":3,"name":"Car Audio System Installation Pune","url":"https://carztotal.com/services#car-audio"},
            {"@type":"ListItem","position":4,"name":"LED & Bi-LED Projector Retrofit Pune","url":"https://carztotal.com/services#lighting"},
            {"@type":"ListItem","position":5,"name":"Custom Car Interiors & Leather Seats Pune","url":"https://carztotal.com/services#interiors"},
            {"@type":"ListItem","position":6,"name":"Solar Window Tinting Pune","url":"https://carztotal.com/services#window-films"},
            {"@type":"ListItem","position":7,"name":"Professional Car Detailing Pune","url":"https://carztotal.com/services#detailing"},
            {"@type":"ListItem","position":8,"name":"Premium Alloy Wheels Pune","url":"https://carztotal.com/services#alloys"}
          ]
        }}
      />
      {/* Background elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[20%] -left-[10%] w-[400px] h-[400px] bg-neon/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-[20%] -right-[10%] w-[500px] h-[500px] bg-electric/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 pt-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-4 inline-block"
          >
            <span className="px-4 py-1.5 rounded-full border border-electric/40 bg-electric/10 text-electric font-bold text-xs tracking-[0.2em] uppercase backdrop-blur-md">
              Our Arsenal
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-6"
          >
            Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric to-neon">Services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg font-medium"
          >
            From precision engineering to aesthetic mastery, explore the full range of upgrades offered at CARZTOTAL.
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
        >
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 group hover:border-electric/40 transition-colors duration-500 relative overflow-hidden"
            >
              {/* Subtle background gradient on hover */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 bg-gradient-to-br ${service.color} transition-opacity duration-500`} />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-br ${service.color} bg-opacity-10 shadow-lg`}>
                  <div className="text-white drop-shadow-md group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                </div>
                
                <h3 className="text-2xl font-black uppercase tracking-wide mb-3 group-hover:text-electric transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 font-medium leading-relaxed mb-8 flex-grow">
                  {service.desc}
                </p>
                
                <div className="grid grid-cols-2 gap-3 mb-8">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-electric mt-2 flex-shrink-0" />
                      <span className="text-sm text-gray-300 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold uppercase text-sm tracking-widest py-3 rounded-xl transition-all group-hover:border-electric/30"
                >
                  Book Service
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 text-center bg-gradient-to-r from-neon/10 via-electric/10 to-neon/10 border border-white/10 rounded-3xl p-12 relative overflow-hidden"
        >
          <h2 className="text-3xl font-black uppercase mb-4">Don't see what you need?</h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-8 font-medium">
            We handle complex custom builds. Contact us directly to discuss your specific vision and requirements.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-white text-black font-black uppercase tracking-widest px-8 py-4 rounded-full hover:scale-105 transition-transform"
          >
            Talk to the Builders
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;
