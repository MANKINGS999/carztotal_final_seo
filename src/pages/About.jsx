import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Target, ShieldCheck, Flame, Users, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';

const VALUES = [
  {
    icon: <Flame size={32} />,
    title: 'Uncompromising Passion',
    desc: 'Automobiles are not just machines to us; they are canvases. Every modification we perform is driven by an intense passion for perfection and street presence.',
  },
  {
    icon: <Target size={32} />,
    title: 'Precision Engineering',
    desc: 'From audio tuning to performance upgrades, our approach is deeply technical. We settle for nothing less than absolute precision in every build.',
  },
  {
    icon: <ShieldCheck size={32} />,
    title: 'Premium Quality',
    desc: 'We partner exclusively with top-tier global brands. If it doesn\'t meet our rigorous standards for durability and performance, it doesn\'t go on your car.',
  },
  {
    icon: <Users size={32} />,
    title: 'Client Collaboration',
    desc: 'Your vision, our execution. We work closely with every client to ensure the final build reflects their unique personality and driving style.',
  }
];

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2, delayChildren: 0.1 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <div className="bg-black min-h-screen text-white pt-24 pb-20 selection:bg-neon selection:text-white relative overflow-hidden">
      <SEOHead
        title="About CARZTOTAL | Pune's Premier Car Modification Studio in Bavdhan"
        description="Learn about CARZTOTAL — Pune's elite automotive styling garage in Bavdhan. Our philosophy: uncompromising passion, precision engineering, and premium global brands for every car modification project."
        canonical="https://carztotal.com/about"
        schema={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "name": "About CARZTOTAL",
          "description": "CARZTOTAL is a premium car modification and detailing studio based in Bavdhan, Pune. Founded on the philosophy of precision, passion, and premium quality.",
          "url": "https://carztotal.com/about",
          "mainEntity": {
            "@type": "AutoRepair",
            "name": "CARZTOTAL",
            "foundingLocation": "Bavdhan, Pune, Maharashtra, India",
            "slogan": "We don't just upgrade cars. We forge art for the streets."
          }
        }}
      />
      
      {/* Background aesthetic elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[20%] -right-[10%] w-[500px] h-[500px] bg-electric/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-[10%] -left-[10%] w-[600px] h-[600px] bg-neon/5 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Hero Section */}
        <div className="text-center mb-24 pt-10">
           <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-4 inline-block"
          >
            <span className="px-4 py-1.5 rounded-full border border-electric/40 bg-electric/10 text-electric font-bold text-xs tracking-[0.2em] uppercase backdrop-blur-md">
              The Philosophy
            </span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-6"
          >
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon to-electric">CARZTOTAL</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-3xl mx-auto text-xl md:text-2xl font-medium leading-relaxed"
          >
            We don't just upgrade cars. We forge <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">ART</span> for the streets.
          </motion.p>
        </div>

        {/* Introduction / Story Block */}
        <section className="mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative bg-[#0a0a0a] border border-white/10 rounded-[3rem] p-8 md:p-16 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-neon/10 to-transparent opacity-50"></div>
            <div className="relative z-10 max-w-4xl">
              <h2 className="text-3xl md:text-5xl font-black uppercase mb-8 tracking-tighter">
                Redefining Automotive <span className="text-neon">Excellence</span>
              </h2>
              <div className="space-y-6 text-gray-400 text-lg font-medium leading-relaxed">
                <p>
                  Located in the heart of Pune at Bavdhan, CARZTOTAL was born from a singular obsession: to elevate the automotive experience beyond factory standards. We recognize that your vehicle is an extension of your persona, deserving of meticulous care and premium enhancements.
                </p>
                <p>
                  As an elite automotive styling and performance garage, we specialize in high-end transformations. Whether it's the rich acoustics of a custom audio setup, the aggressive stance of premium alloys, or the flawless, liquid-glass finish of a 9H ceramic coating, we bring unparalleled craftsmanship to every project.
                </p>
                <p>
                  Our workshop is equipped with the latest technology, and our team of seasoned technicians treat every car like a masterpiece. When you hand us your keys, you're not just a customer—you're a partner in bringing a vision to life.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Our Values */}
        <section className="mb-32">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mix-blend-difference z-20 relative">
              The <span className="text-electric">Blueprint</span>
            </h2>
          </div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {VALUES.map((val, idx) => (
              <motion.div 
                key={val.title}
                variants={itemVariants}
                className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 hover:border-electric/50 transition-all duration-300 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-electric/10 flex items-center justify-center text-electric mb-6 group-hover:scale-110 group-hover:bg-electric group-hover:text-black transition-all shadow-[0_0_20px_rgba(0,204,255,0.1)] group-hover:shadow-[0_0_30px_rgba(0,204,255,0.4)]">
                  {val.icon}
                </div>
                <h3 className="text-xl font-black uppercase tracking-wider mb-4">{val.title}</h3>
                <p className="text-gray-400 font-medium text-sm leading-relaxed">
                  {val.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* CTA Section */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-[3rem] overflow-hidden bg-gradient-to-r from-neon/20 via-[#0a0a0a] to-electric/20 border border-white/10 text-center py-24 px-4"
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=40')] bg-cover bg-center opacity-10 mix-blend-luminosity"></div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
              Join The <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon to-electric">Legacy</span>
            </h2>
            <p className="text-xl text-gray-300 font-medium mb-10">
              Stop dreaming about the perfect ride. Let's build it together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/collection"
                className="bg-white text-black font-black uppercase tracking-widest px-8 py-4 rounded-full hover:scale-105 transition-transform"
              >
                Explore Builds
              </Link>
              <Link 
                to="/contact"
                className="bg-transparent border border-white text-white font-black uppercase tracking-widest px-8 py-4 rounded-full hover:border-electric transition-colors flex items-center justify-center gap-2 group"
              >
                Contact Us
                <ChevronRight size={18} className="group-hover:translate-x-1 group-hover:text-electric transition-all" />
              </Link>
            </div>
          </div>
        </motion.section>

      </div>
    </div>
  );
};

export default About;
