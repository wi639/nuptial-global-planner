import React, { useState } from 'react';
import { Search, MapPin, ExternalLink } from 'lucide-react';

const vendors = [
  {
    name: "Bloom & Basil",
    category: "Florist",
    location: "New York, NY",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800",
    description: "Ethically sourced blooms for modern romantics."
  },
  {
    name: "The Grand Estate",
    category: "Venue",
    location: "Hudson Valley",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800",
    description: "Historic manor with sprawling gardens and luxury ballrooms."
  },
  {
    name: "Captured Light",
    category: "Photography",
    location: "Brooklyn, NY",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&q=80&w=800",
    description: "Candid storytelling and editorial style photography."
  },
  {
    name: "Sweet Confections",
    category: "Catering",
    location: "Manhattan, NY",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&q=80&w=800",
    description: "Custom multi-tier cakes and gourmet dessert bars."
  }
];

const categories = ["All", "Florist", "Venue", "Photography", "Catering", "Music"];

const VendorDirectory = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCat, setSelectedCat] = useState("All");

  const filteredVendors = vendors.filter(v => {
    const matchesSearch = v.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          v.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCat === "All" || v.category === selectedCat;
    return matchesSearch && matchesCat;
  });

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl font-serif text-slate-900 mb-4">Vendor Directory</h2>
            <p className="text-slate-500">Discover our hand-picked network of elite wedding professionals ready to bring your vision to life.</p>
          </div>
          
          <div className="w-full md:w-auto flex flex-col sm:flex-row gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search vendors..."
                className="pl-12 pr-6 py-3 rounded-full bg-white border border-slate-200 focus:ring-2 focus:ring-pink-100 outline-none w-full md:w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select 
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              className="px-6 py-3 rounded-full bg-white border border-slate-200 focus:ring-2 focus:ring-pink-100 outline-none appearance-none cursor-pointer"
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredVendors.map((vendor, idx) => (
            <div key={idx} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={vendor.image} 
                  alt={vendor.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-bold uppercase tracking-widest text-slate-900">
                    {vendor.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-serif font-bold text-slate-900">{vendor.name}</h3>
                  <div className="flex items-center gap-1 text-amber-500">
                    <span className="text-sm font-bold">{vendor.rating}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-slate-400 text-xs mb-4">
                  <MapPin className="w-3 h-3" />
                  <span>{vendor.location}</span>
                </div>
                <p className="text-sm text-slate-500 line-clamp-2 mb-6 h-10">
                  {vendor.description}
                </p>
                <button className="w-full py-2.5 flex items-center justify-center gap-2 rounded-lg bg-slate-50 text-slate-700 font-medium hover:bg-slate-900 hover:text-white transition-all">
                  <span>View Profile</span>
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VendorDirectory;