import React from 'react';
import { motion } from 'framer-motion';
import { X, Mail, Lock } from 'lucide-react';
import { toast } from 'sonner';

const LoginForm = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Welcome back! Loading your dashboard...");
    setTimeout(onClose, 1000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-900 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="p-10 pt-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-serif text-slate-900 mb-2">Client Portal</h2>
            <p className="text-slate-500">Access your planning dashboard and tools</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Email</label>
              <div className="relative">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
                <input 
                  required
                  type="email" 
                  placeholder="name@example.com"
                  className="w-full pl-14 pr-6 py-4 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-pink-200 outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Password</label>
              <div className="relative">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
                <input 
                  required
                  type="password" 
                  placeholder="••••••••"
                  className="w-full pl-14 pr-6 py-4 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-pink-200 outline-none transition-all"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded text-pink-500" />
                <span className="text-slate-600">Remember me</span>
              </label>
              <a href="#" className="text-pink-600 hover:text-pink-700 font-medium">Forgot?</a>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
            >
              Log In
            </button>
          </form>

          <div className="mt-10 text-center text-sm text-slate-500">
            Don't have an account? <br />
            <a href="#booking" onClick={onClose} className="text-pink-600 font-bold hover:underline">Contact us to start planning</a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginForm;