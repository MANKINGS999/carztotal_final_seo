import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Camera,
  Compass,
  Send,
  ChevronRight,
  Star,
  Wrench,
} from 'lucide-react';
import SEOHead from '../components/SEOHead';

/* ─── Garage Info Constants ─── */
const GARAGE_INFO = {
  name: 'CARZTOTAL',
  tagline: "Pune's Premium Automotive Styling & Performance Garage",
  phone: '+91 72700 19019',
  phoneRaw: '+917270019019',
  email: 'info@carztotal.com',
  instagram: '@carztotal',
  instagramUrl: 'https://www.instagram.com/carztotal/',
  whatsapp: '+91 72700 19019',
  address: {
    line1: 'Shop No. 1, Baltuka Classic',
    line2: 'Mumbai–Pune Bangalore Highway, Pashan Exit',
    line3: 'Opp. K Kothari Toyota Workshop',
    line4: 'Bavdhan, Pune, Maharashtra 411021',
    full: 'Shop No. 1, Baltuka Classic, Mumbai–Pune Bangalore Highway, Pashan Exit, Opp. K Kothari Toyota Workshop, Bavdhan, Pune, Maharashtra 411021',
  },
  googleMapsUrl: 'https://maps.app.goo.gl/QFPu5D3YdH2UPw8y7',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.3323062322306!2d73.7744315752327!3d18.525547969383457!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bc0e50f38b0b%3A0xe749899f81be7847!2sBaltuka%20Classic!5e0!3m2!1sen!2sin!4v1713639800000!5m2!1sen!2sin',
  workingHours: [
    { day: 'Monday', time: '10:00 AM – 8:00 PM' },
    { day: 'Tuesday', time: '10:00 AM – 8:00 PM' },
    { day: 'Wednesday', time: '10:00 AM – 8:00 PM' },
    { day: 'Thursday', time: '10:00 AM – 8:00 PM' },
    { day: 'Friday', time: '10:00 AM – 8:00 PM' },
    { day: 'Saturday', time: '10:00 AM – 8:00 PM' },
    { day: 'Sunday', time: '10:00 AM – 6:00 PM' },
  ],
  services: ['Car Audio', 'Seat Covers', 'LED Lighting', 'PPF & Ceramic Coating', 'Alloy Wheels', 'Window Tinting', 'Detailing'],
};

/* ─── Quick Contact Card ─── */
const ContactCard = ({ icon: Icon, label, value, href, accent = false, delay = 0 }) => (
  <motion.a
    href={href}
    target={href?.startsWith('http') ? '_blank' : undefined}
    rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, type: 'spring', stiffness: 150 }}
    whileHover={{ y: -6, scale: 1.02 }}
    className="group bg-[#0a0a0a] border border-white/10 rounded-3xl p-6 flex items-start gap-5 cursor-pointer hover:border-neon/40 transition-all duration-500 relative overflow-hidden"
  >
    {/* Background glow on hover */}
    <div className="absolute inset-0 bg-gradient-to-br from-neon/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-500 ${
      accent
        ? 'bg-neon/10 text-neon group-hover:bg-neon group-hover:text-white group-hover:shadow-[0_0_30px_rgba(255,51,102,0.4)]'
        : 'bg-white/5 text-electric group-hover:bg-electric group-hover:text-black group-hover:shadow-[0_0_30px_rgba(0,204,255,0.4)]'
    }`}>
      <Icon size={24} />
    </div>
    <div className="relative z-10">
      <p className="text-xs font-bold text-gray-500 uppercase tracking-[0.15em] mb-1">{label}</p>
      <p className="text-white font-bold text-lg group-hover:text-neon transition-colors">{value}</p>
    </div>
    <ChevronRight size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-700 group-hover:text-neon group-hover:translate-x-1 transition-all" />
  </motion.a>
);

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Hi! I'm ${formData.name}.%0APhone: ${formData.phone}%0A%0A${encodeURIComponent(formData.message)}`;
    window.open(`https://wa.me/${GARAGE_INFO.phoneRaw}?text=${text}`, '_blank');
  };

  /* ─── Animation Variants ─── */
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 120 } },
  };

  return (
    <div className="bg-black min-h-screen text-white selection:bg-neon selection:text-white relative overflow-hidden">
      <SEOHead
        title="Contact CARZTOTAL | Car Modification Garage in Bavdhan, Pune — +91 72700 19019"
        description="Contact CARZTOTAL for car modification, detailing & upgrades in Pune. Located at Bavdhan near Pashan. Call +91 72700 19019, WhatsApp, or email info@carztotal.com. Open 7 days a week."
        canonical="https://carztotal.com/contact"
        schema={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "name": "Contact CARZTOTAL",
          "url": "https://carztotal.com/contact",
          "description": "Get in touch with CARZTOTAL — Pune's premium car modification garage in Bavdhan.",
          "mainEntity": {
            "@type": "AutoRepair",
            "name": "CARZTOTAL",
            "telephone": "+917270019019",
            "email": "info@carztotal.com",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Shop No. 1, Baltuka Classic, Mumbai–Pune Bangalore Highway, Pashan Exit, Opp. K Kothari Toyota Workshop",
              "addressLocality": "Bavdhan",
              "addressRegion": "Maharashtra",
              "postalCode": "411021",
              "addressCountry": "IN"
            }
          }
        }}
      />
      {/* Background orbs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[5%] right-[10%] w-[500px] h-[500px] bg-neon/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[15%] -left-[10%] w-[600px] h-[600px] bg-electric/5 rounded-full blur-[120px]" />
      </div>

      {/* ─── HERO ─── */}
      <section className="relative pt-32 pb-20 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 inline-block"
          >
            <span className="px-4 py-1.5 rounded-full border border-electric/40 bg-electric/10 text-electric font-bold text-xs tracking-[0.2em] uppercase backdrop-blur-md">
              Get In Touch
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-6"
          >
            Contact{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon to-electric">Us</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg font-medium"
          >
            {GARAGE_INFO.tagline}. Ready to transform your ride? Walk in, call, or message — we're always here.
          </motion.p>
        </div>
      </section>

      {/* ─── QUICK CONTACT CARDS ─── */}
      <section className="relative z-10 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <ContactCard
              icon={Phone}
              label="Phone"
              value={GARAGE_INFO.phone}
              href={`tel:${GARAGE_INFO.phoneRaw}`}
              accent
              delay={0}
            />
            <ContactCard
              icon={MessageCircle}
              label="WhatsApp"
              value={GARAGE_INFO.whatsapp}
              href={`https://wa.me/${GARAGE_INFO.phoneRaw}?text=Hi!%20I%20visited%20your%20website%20and%20want%20to%20know%20more.`}
              accent
              delay={0.05}
            />
            <ContactCard
              icon={Mail}
              label="Email"
              value={GARAGE_INFO.email}
              href={`mailto:${GARAGE_INFO.email}`}
              delay={0.1}
            />
            <ContactCard
              icon={Camera}
              label="Instagram"
              value={GARAGE_INFO.instagram}
              href={GARAGE_INFO.instagramUrl}
              delay={0.15}
            />
          </div>
        </div>
      </section>

      {/* ─── MAIN CONTENT: Map + Form + Info ─── */}
      <section className="relative z-10 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* LEFT: Map + Address */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 100 }}
              className="space-y-6"
            >
              {/* Google Maps Embed */}
              <div className="relative rounded-3xl overflow-hidden border border-white/10 h-[350px] md:h-[400px] group shadow-2xl">
                <iframe
                  src={GARAGE_INFO.mapEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="CARZTOTAL Location"
                  className="grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                {/* Floating badge */}
                <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md text-white text-xs font-bold px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
                  <MapPin size={14} className="text-neon" />
                  Bavdhan, Pune
                </div>
              </div>

              {/* Address Card */}
              <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-6 space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-neon/10 flex items-center justify-center">
                    <MapPin size={20} className="text-neon" />
                  </div>
                  <h3 className="text-lg font-black uppercase tracking-wider">Our Location</h3>
                </div>
                <div className="text-gray-400 font-medium leading-relaxed pl-[52px]">
                  <p>{GARAGE_INFO.address.line1}</p>
                  <p>{GARAGE_INFO.address.line2}</p>
                  <p>{GARAGE_INFO.address.line3}</p>
                  <p className="text-white font-bold">{GARAGE_INFO.address.line4}</p>
                </div>
                <div className="pl-[52px]">
                  <a
                    href={GARAGE_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-electric text-sm font-bold hover:underline group/link"
                  >
                    <Compass size={14} />
                    Get Directions
                    <ChevronRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* RIGHT: Inquiry Form + Working Hours */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 100 }}
              className="space-y-6"
            >
              {/* WhatsApp Inquiry Form */}
              <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-electric/10 flex items-center justify-center">
                    <Send size={20} className="text-electric" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black uppercase tracking-wider">Quick Inquiry</h3>
                    <p className="text-gray-500 text-xs font-medium">Opens a WhatsApp chat with your details</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon/50 focus:bg-white/[0.07] transition-all font-medium"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon/50 focus:bg-white/[0.07] transition-all font-medium"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                      Your Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your car and what you're looking for..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon/50 focus:bg-white/[0.07] transition-all resize-none font-medium"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02, boxShadow: '0px 0px 25px 5px rgba(255,51,102,0.3)' }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-neon to-neon/80 text-white font-black uppercase tracking-widest py-4 rounded-xl overflow-hidden relative group/btn flex items-center justify-center gap-3"
                  >
                    <MessageCircle size={18} />
                    <span className="relative z-10">Send via WhatsApp</span>
                    <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-in-out z-0" />
                  </motion.button>
                </form>
              </div>

              {/* Working Hours */}
              <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-neon/10 flex items-center justify-center">
                    <Clock size={20} className="text-neon" />
                  </div>
                  <h3 className="text-lg font-black uppercase tracking-wider">Working Hours</h3>
                </div>
                <div className="space-y-2.5">
                  {GARAGE_INFO.workingHours.map(({ day, time }) => (
                    <div
                      key={day}
                      className={`flex items-center justify-between px-4 py-2.5 rounded-xl transition-all ${
                        day === today
                          ? 'bg-neon/10 border border-neon/20'
                          : 'bg-white/[0.02] border border-transparent hover:bg-white/5'
                      }`}
                    >
                      <span className={`text-sm font-bold ${day === today ? 'text-neon' : 'text-gray-300'}`}>
                        {day}
                        {day === today && (
                          <span className="ml-2 text-[10px] px-2 py-0.5 bg-neon/20 text-neon rounded-full uppercase tracking-wider">
                            Today
                          </span>
                        )}
                      </span>
                      <span className={`text-sm font-medium ${day === today ? 'text-white' : 'text-gray-500'}`}>
                        {time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES STRIP ─── */}
      <section className="relative z-10 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#0a0a0a] to-[#111] border border-white/10 rounded-3xl p-8 md:p-10"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-electric/10 flex items-center justify-center">
                <Wrench size={20} className="text-electric" />
              </div>
              <h3 className="text-lg font-black uppercase tracking-wider">What We Offer</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {GARAGE_INFO.services.map((service, i) => (
                <motion.span
                  key={service}
                  variants={itemVariants}
                  className="px-5 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-gray-300 text-sm font-bold hover:bg-neon/10 hover:text-neon hover:border-neon/30 transition-all cursor-default flex items-center gap-2"
                >
                  <Star size={12} className="text-neon/50" />
                  {service}
                </motion.span>
              ))}
            </div>
            <p className="text-gray-600 text-sm mt-6 font-medium">
              …and many more. Visit our{' '}
              <a href="/collection" className="text-electric hover:underline">
                collection
              </a>{' '}
              to explore all products & services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section className="relative z-10 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative bg-gradient-to-r from-neon/20 via-[#0a0a0a] to-electric/20 border border-white/10 rounded-3xl p-10 md:p-14 text-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=40')] bg-cover bg-center opacity-10" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4">
                Ready to <span className="text-neon">Transform</span> Your Ride?
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto mb-8 font-medium">
                Book a free consultation. Walk-ins welcome — or schedule your slot on WhatsApp.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  whileHover={{ scale: 1.05, boxShadow: '0px 0px 25px 5px rgba(0,204,255,0.3)' }}
                  whileTap={{ scale: 0.95 }}
                  href={`https://wa.me/${GARAGE_INFO.phoneRaw}?text=Hi!%20I%20want%20to%20book%20a%20slot.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-electric to-electric/80 text-black px-8 py-4 rounded-full font-black uppercase tracking-widest inline-flex items-center gap-2"
                >
                  <MessageCircle size={18} />
                  Book on WhatsApp
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={`tel:${GARAGE_INFO.phoneRaw}`}
                  className="bg-transparent border-2 border-white/20 text-white px-8 py-4 rounded-full font-black uppercase tracking-widest inline-flex items-center gap-2 hover:border-neon transition-colors"
                >
                  <Phone size={18} />
                  Call Now
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
