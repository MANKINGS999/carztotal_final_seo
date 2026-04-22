import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Collection', path: '/collection' },
    { name: 'Services', path: '/services' },
    { name: 'Brands', path: '/brands' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      aria-label="Main navigation"
      className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
        scrolled 
          ? 'bg-black/50 backdrop-blur-2xl border-white/10 shadow-[0_4px_30px_rgba(255,51,102,0.15)] py-4' 
          : 'bg-gradient-to-b from-black/80 to-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          
          <Link to="/" className="flex items-center group relative z-10">
            <motion.div 
              animate={{ filter: ['drop-shadow(0 0 0px #ff3366)', 'drop-shadow(0 0 15px #ff3366)', 'drop-shadow(0 0 0px #ff3366)'] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-3xl font-black tracking-tighter"
            >
              <span className="text-white">CARZ</span>
              <span className="text-neon inline-block mx-1">TOTAL</span>
            </motion.div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center bg-white/5 px-8 py-3 rounded-full backdrop-blur-sm border border-white/5 relative z-10 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
            {navLinks.map((link) => {
              const isHash = link.path.includes('#');
              return isHash ? (
                <a
                  key={link.name}
                  href={link.path}
                  className="text-sm font-bold tracking-widest uppercase transition-all hover:text-neon hover:scale-110 text-gray-300 relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-neon transition-all duration-300 group-hover:w-full shadow-[0_0_10px_#ff3366]"></span>
                </a>
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-bold tracking-widest uppercase transition-all hover:text-neon hover:scale-110 relative group ${
                    location.pathname === link.path ? 'text-neon' : 'text-gray-300'
                  }`}
                >
                  {link.name}
                  <span className={`absolute -bottom-2 left-0 h-[2px] bg-neon transition-all duration-300 shadow-[0_0_10px_#ff3366] ${
                    location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
                </Link>
              )
            })}
          </div>

          <div className="hidden md:flex items-center relative z-10">
            <motion.a
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px 5px rgba(0,204,255,0.4)" }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/+917270019019?text=Hi!%20I%20want%20to%20know%20more%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-electric to-electric/80 text-black px-6 py-3 rounded-full font-black tracking-wider uppercase overflow-hidden relative group"
            >
              <span className="relative z-10">Book Slot</span>
              <div className="absolute inset-0 bg-white/30 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out z-0"></div>
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center relative z-10">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white hover:text-neon transition-colors p-2"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Fullscreen Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-3xl z-40 flex flex-col justify-center items-center h-screen border-b-4 border-neon"
          >
            <div className="flex flex-col space-y-8 text-center">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <a
                    href={link.path}
                    onClick={(e) => {
                      if (!link.path.includes('#')) {
                        setMobileMenuOpen(false);
                      } else {
                        setMobileMenuOpen(false);
                      }
                    }}
                    className={`text-4xl font-black uppercase tracking-widest hover:text-neon transition-colors ${
                      location.pathname === link.path && !link.path.includes('#') ? 'text-electric' : 'text-white'
                    }`}
                  >
                    {link.name}
                  </a>
                </motion.div>
              ))}
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                href="https://wa.me/+917270019019?text=Hi!"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-8 bg-neon text-white px-8 py-4 rounded-full font-black text-xl uppercase tracking-widest shadow-[0_0_30px_rgba(255,51,102,0.6)]"
              >
                Book Now
              </motion.a>
            </div>
            
            {/* Background decorative elements for mobile menu */}
            <div className="absolute top-1/4 left-0 w-64 h-64 bg-neon/20 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-electric/20 rounded-full blur-[100px] pointer-events-none"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
