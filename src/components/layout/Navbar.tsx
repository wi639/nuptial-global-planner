import React, { useState, useEffect } from 'react';
import { Menu, X, Heart, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ onLoginClick }: { onLoginClick: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Inspiration', href: '#gallery' },
    { name: 'Planning Tools', href: '#tools' },
    { name: 'Book Now', href: '#booking' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Heart className={`w-6 h-6 ${scrolled ? 'text-pink-500' : 'text-white'}`} fill="currentColor" />
            <span className={`text-2xl font-serif font-bold ${scrolled ? 'text-slate-900' : 'text-white'}`}>
              Eternal Bloom
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium uppercase tracking-widest transition-colors ${scrolled ? 'text-slate-600 hover:text-pink-500' : 'text-white/90 hover:text-white'}`}
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={onLoginClick}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full border transition-all ${
                scrolled 
                  ? 'border-slate-200 text-slate-700 hover:bg-slate-50' 
                  : 'border-white/30 text-white hover:bg-white/10'
              }`}
            >
              <User className="w-4 h-4" />
              <span className="text-sm font-medium">Client Portal</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${scrolled ? 'text-slate-900' : 'text-white'}`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-3 py-4 text-base font-medium text-slate-700 border-b border-slate-50"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button
                onClick={() => {
                  onLoginClick();
                  setIsOpen(false);
                }}
                className="w-full mt-4 flex items-center justify-center space-x-2 px-4 py-3 bg-pink-500 text-white rounded-lg"
              >
                <User className="w-4 h-4" />
                <span>Client Portal</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;