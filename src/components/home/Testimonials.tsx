import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah & Michael",
    role: "Married June 2023",
    content: "The Eternal Bloom team turned our vague ideas into a fairytale reality. Their attention to detail and calm presence on our wedding day was worth every penny.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4cc3119d-dc1b-49ef-a539-4306cf742e74/testimonial-1-42c5ab6a-1774859601158.webp"
  },
  {
    name: "Emily & David",
    role: "Married September 2023",
    content: "We were stressed about the planning process until we hired them. Suddenly, everything became easy. Our guests still talk about the decor and the flow of the night!",
    image: "https://images.unsplash.com/photo-1623091411395-09e79fdbfcf3?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "James & Olivia",
    role: "Married October 2023",
    content: "Professional, creative, and incredibly organized. They handled a venue crisis behind the scenes without us even knowing. Truly the best in the business.",
    image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800"
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-pink-50/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-slate-900 mb-4">Love Stories</h2>
          <p className="text-slate-500">Kind words from our beautiful couples.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow relative"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-pink-100 -scale-x-100 opacity-50" />
              
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={t.image} 
                  alt={t.name} 
                  className="w-16 h-16 rounded-full object-cover ring-4 ring-pink-50"
                />
                <div>
                  <h4 className="font-serif font-bold text-slate-900">{t.name}</h4>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">{t.role}</p>
                </div>
              </div>
              
              <p className="text-slate-600 leading-relaxed italic">
                "{t.content}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;