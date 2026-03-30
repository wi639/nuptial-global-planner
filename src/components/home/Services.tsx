import React from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Sparkles, Gem, Clock } from 'lucide-react';

const packages = [
  {
    title: "Full Planning",
    price: "From $5,500",
    description: "Our most comprehensive service for the couple who wants us to handle every single detail from start to finish.",
    icon: <Sparkles className="w-8 h-8 text-pink-400" />,
    features: [
      "Unlimited planning meetings",
      "Budget development & management",
      "Vendor sourcing & negotiations",
      "Venue selection & site visits",
      "Comprehensive design concept",
      "Full wedding day coordination"
    ],
    accent: "bg-pink-50"
  },
  {
    title: "Partial Planning",
    price: "From $3,500",
    description: "Designed for couples who have started their planning but want professional guidance for the remaining details.",
    icon: <Gem className="w-8 h-8 text-emerald-500" />,
    features: [
      "Vendor recommendations",
      "6 planning sessions",
      "Timeline development",
      "Floor plan design",
      "Coordination with existing vendors",
      "Full wedding day coordination"
    ],
    accent: "bg-emerald-50",
    popular: true
  },
  {
    title: "Day-Of Coordination",
    price: "From $1,800",
    description: "For the couple who has planned everything but wants to relax and enjoy their wedding day while we manage the execution.",
    icon: <Clock className="w-8 h-8 text-amber-400" />,
    features: [
      "Starts 6 weeks before wedding",
      "Final vendor confirmations",
      "Rehearsal coordination",
      "Full wedding day management",
      "Setup & breakdown oversight",
      "Wedding day emergency kit"
    ],
    accent: "bg-slate-50"
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif text-slate-900 mb-4"
          >
            Bespoke Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 max-w-2xl mx-auto"
          >
            We offer a variety of planning and coordination services tailored to meet your unique needs and vision for your special day.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col ${pkg.accent}`}
            >
              {pkg.popular && (
                <div className="absolute top-0 right-10 -translate-y-1/2 bg-slate-900 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" /> Most Popular
                </div>
              )}
              
              <div className="mb-6">{pkg.icon}</div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">{pkg.title}</h3>
              <p className="text-pink-600 font-bold text-lg mb-4">{pkg.price}</p>
              <p className="text-slate-600 mb-8 text-sm leading-relaxed">{pkg.description}</p>
              
              <ul className="space-y-4 mb-8 flex-grow">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button className="w-full py-4 rounded-xl border-2 border-slate-900 text-slate-900 font-bold hover:bg-slate-900 hover:text-white transition-colors">
                Select Package
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;