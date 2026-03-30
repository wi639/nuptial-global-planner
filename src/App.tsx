import React, { useState } from 'react';
import { Toaster } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Mail, Phone, MapPin, Camera, Share2 } from 'lucide-react';
import './styles.css';

// Components
import Navbar from './components/layout/Navbar';
import Hero from './components/home/Hero';
import Services from './components/home/Services';
import Gallery from './components/home/Gallery';
import WeddingChecklist from './components/tools/WeddingChecklist';
import VendorDirectory from './components/tools/VendorDirectory';
import BookingForm from './components/booking/BookingForm';
import Testimonials from './components/home/Testimonials';
import LoginForm from './components/auth/LoginForm';

function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased selection:bg-pink-100 selection:text-pink-900">
      <Toaster position="top-center" expand={true} richColors />
      
      <Navbar onLoginClick={() => setIsLoginOpen(true)} />

      <main>
        <Hero />
        <Services />
        <Gallery />
        <WeddingChecklist />
        <VendorDirectory />
        <Testimonials />
        <BookingForm />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <Heart className="w-6 h-6 text-pink-400" fill="currentColor" />
                <span className="text-2xl font-serif font-bold text-white">
                  Eternal Bloom
                </span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                We believe every love story deserves a beautiful beginning. Our mission is to create timeless celebrations that reflect your unique journey.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-pink-500 transition-colors">
                  <Camera className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-pink-500 transition-colors">
                  <Share2 className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-serif font-bold mb-6 text-white">Quick Links</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#services" className="hover:text-white transition-colors">Planning Packages</a></li>
                <li><a href="#gallery" className="hover:text-white transition-colors">Inspiration Board</a></li>
                <li><a href="#tools" className="hover:text-white transition-colors">Planning Tools</a></li>
                <li><a href="#booking" className="hover:text-white transition-colors">Schedule Consultation</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-serif font-bold mb-6 text-white">Contact Us</h4>
              <ul className="space-y-4 text-slate-400">
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-pink-400" />
                  <span>+1 (212) 555-0123</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-pink-400" />
                  <span>hello@eternalbloom.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-pink-400" />
                  <span>245 Fifth Ave, NY 10016</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-serif font-bold mb-6 text-white">Newsletter</h4>
              <p className="text-slate-400 text-sm mb-4">Subscribe for wedding tips and inspiration.</p>
              <form className="flex flex-col gap-3">
                <input 
                  type="email" 
                  placeholder="Your Email"
                  className="px-5 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-pink-400 outline-none transition-all text-white"
                />
                <button className="py-3 bg-white text-slate-900 font-bold rounded-xl hover:bg-pink-50 transition-colors">
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          <div className="pt-10 border-t border-white/10 text-center text-slate-500 text-sm">
            <p>© {new Date().getFullYear()} Eternal Bloom Wedding Planning. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {isLoginOpen && (
          <LoginForm 
            isOpen={isLoginOpen} 
            onClose={() => setIsLoginOpen(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;