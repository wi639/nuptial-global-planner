import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';

const galleryItems = [
  {
    title: "Summer Garden Party",
    category: "Ceremony",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4cc3119d-dc1b-49ef-a539-4306cf742e74/ceremony-inspiration-c1b84497-1774859601918.webp"
  },
  {
    title: "Midnight Lace Cake",
    category: "Decor",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4cc3119d-dc1b-49ef-a539-4306cf742e74/cake-inspiration-9793bddb-1774859601419.webp"
  },
  {
    title: "Sage & Willow Brides",
    category: "Attire",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4cc3119d-dc1b-49ef-a539-4306cf742e74/gallery-bridal-party-0514af5a-1774859602655.webp"
  },
  {
    title: "Eternal Promises",
    category: "Details",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4cc3119d-dc1b-49ef-a539-4306cf742e74/rings-detail-38eb28a6-1774859601775.webp"
  },
  {
    title: "Reception Grandeur",
    category: "Ceremony",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4cc3119d-dc1b-49ef-a539-4306cf742e74/hero-bg-53e859d7-1774859602655.webp"
  },
  {
    title: "Planning the Dream",
    category: "Decor",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4cc3119d-dc1b-49ef-a539-4306cf742e74/service-planning-afdc20d0-1774859602397.webp"
  }
];

const categories = ["All", "Ceremony", "Decor", "Attire", "Details"];

const Gallery = () => {
  const [filter, setFilter] = useState("All");
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const filteredItems = filter === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <section id="gallery" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-4">Inspiration Board</h2>
          <p className="text-slate-500 mb-8">Browse our collection of curated wedding aesthetics and past events.</p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === cat 
                    ? 'bg-slate-900 text-white' 
                    : 'bg-white text-slate-600 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode='popLayout'>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-white shadow-md"
              >
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center">
                  <p className="text-white/80 text-xs uppercase tracking-widest mb-2">{item.category}</p>
                  <h3 className="text-white text-xl font-serif mb-4">{item.title}</h3>
                  <button 
                    onClick={() => setSelectedImg(item.image)}
                    className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-colors"
                  >
                    <Maximize2 className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-10"
            onClick={() => setSelectedImg(null)}
          >
            <button className="absolute top-10 right-10 text-white">
              <X className="w-10 h-10" />
            </button>
            <motion.img 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={selectedImg} 
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              alt="Gallery Preview"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;