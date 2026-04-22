import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, Sparkles, Droplets, Zap, ChevronRight } from 'lucide-react';
import { fetchProducts } from '../utils/api';
import ProductCard from '../components/ProductCard';
import SEOHead from '../components/SEOHead';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, -300]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts();
        setFeaturedProducts(data.slice(0, 4));
      } catch (error) {
        console.error("Failed to load featured products", error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  const services = [
    { icon: <Shield size={40} />, title: "Paint Protection", desc: "Premium PPF and Ceramic Coatings" },
    { icon: <Sparkles size={40} />, title: "Pro Detailing", desc: "Interior & Exterior deep cleansing" },
    { icon: <Zap size={40} />, title: "Lighting Upgrades", desc: "High-intensity LED & Projector retrofits" },
    { icon: <Droplets size={40} />, title: "Custom Interiors", desc: "Luxury leather seats & cabin styling" },
  ];

  const brandLogos = [
    "BLAUPUNKT", "PIONEER", "AUDISON", "HARMAN KARDON", "GARWARE", "3M", "LLUMAR", "AOZOOM", "70MAI"
  ];

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2, delayChildren: 0.3 } 
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 50, filter: 'blur(10px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { type: 'spring', stiffness: 100, damping: 20 }
    }
  };

  return (
    <div className="bg-black min-h-screen text-white overflow-hidden selection:bg-neon selection:text-white relative">
      <SEOHead
        title="CARZTOTAL | Premium Car Modification & Detailing Garage in Pune"
        description="CARZTOTAL is Pune's #1 premium car modification studio in Bavdhan. Experts in PPF, 9H ceramic coating, car audio, LED projector upgrades, alloy wheels, window tinting & custom leather interiors. Call +91 72700 19019."
        canonical="https://carztotal.com/"
        schema={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {"@type":"Question","name":"Where is CARZTOTAL located in Pune?","acceptedAnswer":{"@type":"Answer","text":"CARZTOTAL is located at Shop No. 1, Baltuka Classic, Mumbai–Pune Bangalore Highway, Pashan Exit, Opp. K Kothari Toyota Workshop, Bavdhan, Pune, Maharashtra 411021."}},
            {"@type":"Question","name":"What car modification services does CARZTOTAL offer?","acceptedAnswer":{"@type":"Answer","text":"CARZTOTAL offers PPF, 9H Ceramic Coating, car audio (Blaupunkt, Pioneer, Audison), LED & Bi-LED projector retrofits (Aozoom), custom leather interiors, solar window tinting (Garware, Llumar), professional detailing, and premium alloy wheels."}},
            {"@type":"Question","name":"What are CARZTOTAL's working hours?","acceptedAnswer":{"@type":"Answer","text":"CARZTOTAL is open Monday–Saturday 10 AM–8 PM and Sunday 10 AM–6 PM."}},
            {"@type":"Question","name":"Does CARZTOTAL offer ceramic coating in Pune?","acceptedAnswer":{"@type":"Answer","text":"Yes. CARZTOTAL offers professional 9H ceramic coating in Pune with extreme hydrophobicity, chemical resistance, and a deep candy gloss finish."}},
            {"@type":"Question","name":"How can I contact CARZTOTAL for a car modification quote?","acceptedAnswer":{"@type":"Answer","text":"Call or WhatsApp CARZTOTAL at +91 72700 19019, email info@carztotal.com, or walk into the garage at Bavdhan, Pune."}}
          ]
        }}
      />
      
      {/* Global Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-neon via-electric to-neon z-[60] origin-left"
        style={{ scaleX }}
      />

      {/* Floating Background Orbs - Optimized blur for performance */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div 
          animate={{ x: [0, 50, -50, 0], y: [0, -50, 50, 0] }} 
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[10%] -left-[5%] w-[400px] h-[400px] bg-neon/5 rounded-full blur-[80px]"
        />
        <motion.div 
          animate={{ x: [0, -70, 70, 0], y: [0, 70, -70, 0] }} 
          transition={{ duration: 25, repeat: Infinity, ease: "linear", delay: 2 }}
          className="absolute top-[30%] -right-[10%] w-[500px] h-[500px] bg-electric/5 rounded-full blur-[100px]"
        />
      </div>

      {/* HERO SECTION */}
      <section className="relative h-screen flex flex-col justify-center items-center z-10 pt-20 border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <motion.div style={{ y: yParallax }} className="w-full h-[120%]">
            <img 
              src="https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80" 
              alt="CARZTOTAL premium car modification garage in Pune — PPF, ceramic coating, audio upgrades"
              className="w-full h-full object-cover"
            />
          </motion.div>
          {/* Lighter gradient just to fade the bottom into the next section */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black"></div>
        </div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 text-center px-4 max-w-6xl mx-auto flex flex-col items-center"
        >
          <motion.div variants={itemVariants} className="mb-6 inline-block">
            <span className="px-4 py-1.5 rounded-full border border-neon/50 bg-neon/10 text-neon font-bold text-sm tracking-[0.2em] uppercase backdrop-blur-md shadow-[0_0_20px_rgba(255,51,102,0.3)]">
              Welcome to the Next Level
            </span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-6xl md:text-[8rem] font-black tracking-tighter leading-[0.9] mb-8 drop-shadow-[0_0_30px_rgba(0,0,0,0.8)]">
            BUILT FOR <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon via-white to-electric filter drop-shadow-[0_0_25px_rgba(255,51,102,0.6)]">
              THE STREETS.
            </span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl font-medium">
            Ultimate precision. Aggressive stance. Total dominance.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6">
            <Link 
              to="/collection" 
              className="group relative px-10 py-5 bg-white text-black font-black uppercase tracking-widest overflow-hidden rounded-full hover:scale-105 transition-transform"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-neon to-electric translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0"></div>
              <span className="relative z-10 group-hover:text-white transition-colors duration-500">Explore Collection</span>
            </Link>
            
            <a 
              href="https://wa.me/+917270019019?text=Hi,%20I'm%20looking%20to%20build%20my%20car." 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative px-10 py-5 bg-transparent border-2 border-white/20 text-white font-black uppercase tracking-widest rounded-full hover:border-neon transition-colors duration-300"
            >
              <span className="relative z-10 flex items-center gap-2">
                Talk to Builders
                <ChevronRight className="group-hover:translate-x-2 transition-transform" />
              </span>
            </a>
          </motion.div>
        </motion.div>

        {/* Ticker Tape - Reduced shadow intensity */}
        <div className="absolute bottom-0 left-0 w-full bg-neon text-white font-black uppercase tracking-[0.3em] overflow-hidden py-3 transform origin-bottom -skew-y-1 shadow-lg">
          <motion.div 
            animate={{ x: ["0%", "-50%"] }} 
            transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
            className="flex whitespace-nowrap"
          >
            {[...Array(4)].map((_, i) => (
              <span key={i} className="mx-4">
                PREMIUM GARAGE • CUSTOM BUILDS • STREET PERFORMANCE • AESTHETIC UPGRADES • 
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* MARQUEE BRANDS SECTION */}
      <section id="brands" className="py-16 bg-black border-b border-white/5 relative z-10 overflow-hidden">
        <div className="mb-8 text-center text-gray-500 text-sm tracking-[0.3em] font-bold uppercase">Trusted By Industry Leaders</div>
        <div className="relative flex overflow-x-hidden">
          <motion.div 
            animate={{ x: ["0%", "-50%"] }} 
            transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
            className="flex whitespace-nowrap items-center gap-20 px-10"
          >
            {[...brandLogos, ...brandLogos].map((brand, i) => (
              <span key={i} className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-gray-600 to-gray-800 opacity-50 hover:opacity-100 hover:from-white hover:to-gray-400 transition-all duration-500 cursor-default">
                {brand}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-32 bg-[#0a0a0a] relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-24"
          >
            <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter">OUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon to-electric">ARSENAL</span></h2>
            <div className="h-1 w-32 bg-gradient-to-r from-neon to-electric mx-auto rounded-full shadow-[0_0_15px_#ff3366]"></div>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.8, rotateX: 45 }}
                whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1, type: "spring", bounce: 0.4 }}
                whileHover={{ y: -10 }}
                className="bg-black/50 backdrop-blur-sm p-10 rounded-3xl border border-white/5 text-center group transition-all duration-300 hover:border-neon hover:bg-[#111]"
              >
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-white/5 text-neon mb-8 group-hover:scale-110 group-hover:-translate-y-4 group-hover:bg-neon group-hover:text-white group-hover:shadow-[0_15px_30px_rgba(255,51,102,0.4)] transition-all duration-500">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-wider">{service.title}</h3>
                <p className="text-gray-400 font-medium leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED COLLECTION */}
      <section className="py-32 bg-black relative z-10 border-t border-white/5">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-electric/5 to-transparent pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8"
          >
            <div>
              <h2 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tighter">LATEST <br/><span className="text-electric drop-shadow-[0_0_20px_rgba(0,204,255,0.4)]">DROP.</span></h2>
            </div>
            <Link to="/collection" className="group flex items-center gap-3 text-xl font-bold uppercase tracking-widest text-white hover:text-electric transition-colors">
              <span className="relative overflow-hidden line-clamp-1 pb-1 border-b-2 border-transparent group-hover:border-electric">
                View Full Catalog
              </span>
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-electric group-hover:text-black transition-colors">
                <ChevronRight />
              </div>
            </Link>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="animate-pulse bg-white/5 rounded-3xl h-[450px]"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {featuredProducts.map((product, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 100 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ABOUT / PHILOSOPHY - FLASHY TYPOGRAPHY MODULAR SECTION */}
      <section id="about" className="py-40 bg-[#050505] relative z-10 overflow-hidden border-t border-white/5">
        <motion.div 
          initial={{ rotate: -5, scale: 1.2, opacity: 0 }}
          whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "circOut" }}
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <motion.h2 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-2xl font-bold text-neon mb-8 tracking-[0.4em] uppercase"
            >
              The Philosophy
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-6xl font-black leading-tight mb-12 text-gray-300"
            >
              WE DON'T JUST UPGRADE CARS. <br/> WE FORGE <span className="text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]">ART</span> FOR THE STREETS.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              whileInView={{ opacity: 1, width: "100%" }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 1 }}
              className="h-1 bg-gradient-to-r from-neon to-transparent mb-12"
            ></motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <a 
                href="#footer"
                className="bg-transparent border border-white text-white font-black uppercase tracking-widest px-10 py-5 rounded-full hover:bg-white hover:text-black transition-all hover:scale-105 inline-block"
              >
                Join the Elite
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* GOOGLE MAPS SECTION */}
      <section className="py-20 bg-black border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-tighter">FIND THE <span className="text-neon">BASE</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto font-medium">
              Visit our state-of-the-art performance garage in Pune.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full h-[450px] rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_30px_rgba(255,51,102,0.1)] grayscale hover:grayscale-0 transition-all duration-700"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.3323062322306!2d73.7744315752327!3d18.525547969383457!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bc0e50f38b0b%3A0xe749899f81be7847!2sBaltuka%20Classic!5e0!3m2!1sen!2sin!4v1713639800000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="CARZTOTAL Showroom Location"
            ></iframe>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
