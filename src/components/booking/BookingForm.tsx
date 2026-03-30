import React from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Calendar, Users, MapPin, Send } from 'lucide-react';

const BookingForm = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Your inquiry has been sent! We'll reach out within 24 hours.");
  };

  return (
    <section id="booking" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative">
          {/* Decorative elements */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-pink-50 rounded-full blur-3xl opacity-50" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-50 rounded-full blur-3xl opacity-50" />

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-8 leading-tight">
                Let's Begin Your <br />
                <span className="italic">Journey Together</span>
              </h2>
              <p className="text-lg text-slate-500 mb-12 max-w-lg">
                We're honored to potentially be a part of your story. Share a few details about your vision, and let's schedule a complimentary consultation.
              </p>

              <div className="space-y-8">
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-pink-50 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-pink-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Our Studio</h4>
                    <p className="text-slate-500 text-sm">245 Fifth Avenue, 10th Floor, New York, NY 10016</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center flex-shrink-0">
                    <Calendar className="text-emerald-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Availability</h4>
                    <p className="text-slate-500 text-sm">Mon-Fri: 9am - 7pm | Sat: 10am - 4pm</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-slate-100"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Your Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Jane Doe"
                      className="w-full px-6 py-4 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-pink-200 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="jane@example.com"
                      className="w-full px-6 py-4 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-pink-200 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Event Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
                      <input 
                        type="date" 
                        className="w-full pl-14 pr-6 py-4 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-pink-200 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Guest Count</label>
                    <div className="relative">
                      <Users className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
                      <input 
                        type="number" 
                        placeholder="150"
                        className="w-full pl-14 pr-6 py-4 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-pink-200 outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Message</label>
                  <textarea 
                    rows={4}
                    placeholder="Tell us about your dream wedding..."
                    className="w-full px-6 py-4 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-pink-200 outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-800 transition-all transform hover:-translate-y-1 shadow-lg shadow-slate-200"
                >
                  <Send className="w-5 h-5" />
                  <span>Send Inquiry</span>
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;