import { motion } from 'motion/react';
import { CATEGORIES } from '../data/furnitureData';
import { Sofa, Bed, Archive, Utensils, Briefcase, ArrowRight } from 'lucide-react';

interface CategoriesProps {
  onSelectCategory: (categoryName: string) => void;
}

export default function Categories({ onSelectCategory }: CategoriesProps) {
  // Map category names to appropriate icons
  const getCategoryIcon = (name: string) => {
    switch (name) {
      case 'Sofas':
        return <Sofa className="h-6 w-6" />;
      case 'Beds':
        return <Bed className="h-6 w-6" />;
      case 'Wardrobes':
        return <Archive className="h-6 w-6" />;
      case 'Dining Tables':
        return <Utensils className="h-6 w-6" />;
      case 'Office Furniture':
        return <Briefcase className="h-6 w-6" />;
      default:
        return <Sofa className="h-6 w-6" />;
    }
  };

  return (
    <section id="categories" className="py-24 bg-stone-100 border-y border-stone-200/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold text-amber-800 tracking-wider uppercase font-sans">
            Categories
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight mt-2 mb-4">
            Furniture For Every Room
          </h2>
          <p className="font-sans text-stone-600 text-sm sm:text-base leading-relaxed">
            Select a category to view our solid teakwood and sheesham furniture designs.
          </p>
        </div>

        {/* Categories Grid - 5 Columns Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6" id="categories-grid">
          {CATEGORIES.map((cat, idx) => (
            <motion.button
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onClick={() => onSelectCategory(cat.name)}
              className="group text-left bg-stone-50 hover:bg-stone-900 hover:text-stone-100 p-5 rounded-xl border border-stone-200/60 hover:border-stone-900 transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1 focus:outline-none cursor-pointer flex flex-col justify-between h-72 relative overflow-hidden"
              id={`category-card-${cat.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {/* Subtle background image layout in the card */}
              <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-20 transition-opacity">
                <img
                  src={cat.image}
                  alt=""
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Card Content - elevated above background */}
              <div className="relative z-10 flex flex-col gap-4">
                <div className="p-3 bg-stone-200/50 group-hover:bg-amber-800/20 text-stone-700 group-hover:text-amber-500 rounded-lg w-fit transition-colors">
                  {getCategoryIcon(cat.name)}
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-stone-900 group-hover:text-stone-50 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="font-sans text-xs text-stone-500 group-hover:text-stone-300 mt-2 line-clamp-3 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </div>

              <div className="relative z-10 flex items-center justify-between mt-4 pt-4 border-t border-stone-200/40 group-hover:border-stone-700/50">
                <span className="text-[10px] font-sans uppercase font-bold text-stone-400 group-hover:text-stone-400 tracking-wider">
                  {cat.count} Styles Available
                </span>
                <span className="p-1 text-amber-800 group-hover:text-amber-400 group-hover:translate-x-1 transition-all">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>

      </div>
    </section>
  );
}
