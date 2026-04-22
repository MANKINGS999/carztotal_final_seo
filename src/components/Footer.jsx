import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer
      className="bg-graphite pt-16 pb-8 border-t border-gray-800"
      itemScope
      itemType="https://schema.org/AutoRepair"
    >
      {/* Hidden machine-readable identity — helps Google Knowledge Panel */}
      <meta itemProp="name" content="CARZTOTAL" />
      <meta itemProp="url" content="https://carztotal.com" />
      <meta itemProp="telephone" content="+917270019019" />
      <meta itemProp="email" content="info@carztotal.com" />
      <meta itemProp="priceRange" content="₹₹₹" />
      <meta itemProp="description" content="Pune's premium car modification and detailing garage in Bavdhan, specialising in PPF, 9H ceramic coating, car audio, LED retrofits, alloy wheels, and window tinting." />
      <span itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
        <meta itemProp="streetAddress" content="Shop No. 1, Baltuka Classic, Mumbai–Pune Bangalore Highway, Pashan Exit, Opp. K Kothari Toyota Workshop" />
        <meta itemProp="addressLocality" content="Bavdhan" />
        <meta itemProp="addressRegion" content="Maharashtra" />
        <meta itemProp="postalCode" content="411021" />
        <meta itemProp="addressCountry" content="IN" />
      </span>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

          <div>
            <h3 className="text-2xl font-bold tracking-wider text-white mb-4">
              CARZ<span className="text-neon">TOTAL</span>
            </h3>
            <p className="text-gray-400 mb-6 max-w-sm">
              Premium automotive styling and performance garage in Bavdhan, Pune. We don't just upgrade cars, we build street experiences.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link>
              </li>
              <li>
                <Link to="/collection" className="text-gray-400 hover:text-white transition-colors">Collection</Link>
              </li>
              <li>
                <Link to="/brands" className="text-gray-400 hover:text-white transition-colors">Brands</Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition-colors">About</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Contact Us</Link>
              </li>
            </ul>
          </nav>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
            <address className="not-italic">
              <ul className="space-y-4">
                <li className="flex items-start">
                  <MapPin size={20} className="text-neon mr-3 mt-1 flex-shrink-0" aria-hidden="true" />
                  <span className="text-gray-400">
                    Shop No. 1, Baltuka Classic,<br />
                    Mumbai–Pune Bangalore Highway, Pashan Exit,<br />
                    Opp. K Kothari Toyota Workshop,<br />
                    Bavdhan, Pune, Maharashtra 411021
                  </span>
                </li>
                <li className="flex items-center">
                  <Phone size={20} className="text-neon mr-3 flex-shrink-0" aria-hidden="true" />
                  <a href="tel:+917270019019" className="text-gray-400 hover:text-white transition-colors" aria-label="Call CARZTOTAL">
                    +91 72700 19019
                  </a>
                </li>
                <li className="flex items-center">
                  <Mail size={20} className="text-neon mr-3 flex-shrink-0" aria-hidden="true" />
                  <a href="mailto:info@carztotal.com" className="text-gray-400 hover:text-white transition-colors" aria-label="Email CARZTOTAL">
                    info@carztotal.com
                  </a>
                </li>
              </ul>
            </address>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} CARZTOTAL. All rights reserved. | Car Modification Garage in Pune
          </p>
          <a
            href="https://wa.me/+917270019019?text=Hi,%20I%20came%20from%20the%20website%20and%20want%20to%20know%20more."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 md:mt-0 text-sm bg-gray-800 text-gray-300 px-4 py-2 rounded border border-gray-700 hover:bg-neon hover:text-white hover:border-transparent transition-all"
            aria-label="Chat with CARZTOTAL on WhatsApp"
          >
            Chat with us
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
