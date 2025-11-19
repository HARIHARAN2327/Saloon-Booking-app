import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Facebook, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from './ui/button';

const Footer = () => {
  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'Youtube' }
  ];

  const menuLinks = [
    { title: 'Services', links: ['Haircut & Styling', 'Hair Coloring', 'Spa & Massage', 'Bridal Makeup'] },
    { title: 'Company', links: ['About Us', 'Our Team', 'Careers', 'Press'] },
    { title: 'Support', links: ['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service'] }
  ];

  return (
    <footer className="relative bg-black border-t border-white/10 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-rose-400/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-300/5 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16">
        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16 py-16 rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10"
        >
          <h2
            className="text-4xl md:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: '"Bebas Neue", sans-serif' }}
          >
            Ready for your next glow-up?
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
            No wait times. No calls. Just tap & go.
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-rose-400 to-amber-300 text-white text-lg px-12 py-6 border-0 hover:shadow-2xl hover:shadow-rose-500/50 transition-all duration-300 hover:scale-105"
            onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Book Your Slot Now
          </Button>
        </motion.div>

        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3
                className="text-3xl font-bold text-white mb-4"
                style={{ fontFamily: '"Bebas Neue", sans-serif' }}
              >
                LUXEGLOW
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-amber-300"> STUDIO</span>
              </h3>
              <p className="text-gray-400 mb-6 max-w-sm" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
                Elevating beauty experiences with seamless booking, top-tier stylists, and premium services.
              </p>
              {/* Contact Info */}
              <div className="space-y-3">
                <a href="mailto:hello@luxeglow.studio" className="flex items-center gap-2 text-gray-400 hover:text-rose-400 transition-colors">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">hello@luxeglow.studio</span>
                </a>
                <a href="tel:+15551234567" className="flex items-center gap-2 text-gray-400 hover:text-rose-400 transition-colors">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">(555) 123-4567</span>
                </a>
                <div className="flex items-center gap-2 text-gray-400">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">Downtown, Westside & Uptown</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Menu Links */}
          {menuLinks.map((menu, index) => (
            <motion.div
              key={menu.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <h4
                className="text-white font-bold text-lg mb-4"
                style={{ fontFamily: '"Bebas Neue", sans-serif' }}
              >
                {menu.title}
              </h4>
              <ul className="space-y-2">
                {menu.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                      style={{ fontFamily: '"Space Grotesk", sans-serif' }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-gray-400 text-sm"
            style={{ fontFamily: '"Space Grotesk", sans-serif' }}
          >
            © 2025 LuxeGlow Studio. All rights reserved.
          </motion.p>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex items-center gap-4"
          >
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-rose-400 transition-all duration-300"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;