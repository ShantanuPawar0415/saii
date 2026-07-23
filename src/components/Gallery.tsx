import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data/furnitureData';
import { Camera, Maximize2, X } from 'lucide-react';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const filters = ['All', 'Living Room', 'Bedroom', 'Dining', 'Office'];

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    return activeFilter === 'All' || item.category === activeFilter;
  });

  return (
    <section id="gallery" className="py-24 bg-stone-50 border-t border-stone-200/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs font-semibold text-amber-800 tracking-wider uppercase font-sans">
              Customer Spaces
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight mt-1">
              Sai Samarth Furniture In Real Homes
            </h2>
            <p className="font-sans text-stone-500 text-sm mt-2 max-w-lg">
              Explore how our furniture shapes cozy rooms and light-filled layouts across Maharashtra. Send us a photo of your setup to be featured!
            </p>
          </div>

          {/* Quick Filter Menu */}
          <div className="flex flex-wrap gap-2" id="gallery-filters">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-3.5 py-1.5 rounded-lg font-sans text-xs font-semibold transition-all cursor-pointer focus:outline-none ${
                  activeFilter === f
                    ? 'bg-stone-900 text-stone-50 shadow-sm'
                    : 'bg-stone-200/50 text-stone-600 hover:bg-stone-200 hover:text-stone-900'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid - Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="gallery-grid">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative aspect-square overflow-hidden rounded-xl border border-stone-200 bg-stone-100 shadow-sm cursor-pointer"
                onClick={() => setSelectedImg(item.image)}
                id={`gallery-item-${item.id}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Cover Overlay details on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="flex items-center gap-2 text-amber-500 font-sans text-xs font-bold uppercase tracking-wider mb-1">
                    <Camera className="h-4 w-4" />
                    <span>{item.category}</span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-stone-100 leading-tight">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs text-stone-300 mt-1">
                    {item.subtitle}
                  </p>
                  
                  {/* Expand badge */}
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-stone-100 p-2 rounded-lg hover:bg-white/30 transition-colors">
                    <Maximize2 className="h-4 w-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Fullscreen Photo Lightbox */}
        <AnimatePresence>
          {selectedImg && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/90 backdrop-blur-sm" id="gallery-lightbox-overlay">
              <button
                onClick={() => setSelectedImg(null)}
                className="absolute top-6 right-6 p-2 bg-stone-800/80 hover:bg-stone-700/80 text-stone-100 rounded-full transition-colors border border-stone-700 shadow-lg cursor-pointer focus:outline-none"
                aria-label="Close Lightbox"
              >
                <X className="h-6 w-6" />
              </button>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="max-w-4xl max-h-[85vh] relative rounded-xl overflow-hidden shadow-2xl border border-stone-800"
              >
                <img
                  src={selectedImg}
                  alt="Customer setup expanded view"
                  className="w-full h-auto object-contain max-h-[85vh]"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
