import { motion } from 'motion/react';
import { WHY_CHOOSE_US } from '../data/furnitureData';
import { Trees, Hammer, Truck, ShieldCheck, Heart, Sparkles } from 'lucide-react';

export default function WhyChooseUs() {
  // Map feature icons dynamically
  const getFeatureIcon = (iconName: string) => {
    switch (iconName) {
      case 'Trees':
        return <Trees className="h-6 w-6 text-amber-800" />;
      case 'Hammer':
        return <Hammer className="h-6 w-6 text-amber-800" />;
      case 'Truck':
        return <Truck className="h-6 w-6 text-amber-800" />;
      case 'ShieldCheck':
        return <ShieldCheck className="h-6 w-6 text-amber-800" />;
      default:
        return <Heart className="h-6 w-6 text-amber-800" />;
    }
  };

  return (
    <section id="why-us" className="py-24 bg-stone-900 text-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Content Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center mb-16">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold text-amber-500 tracking-wider uppercase font-sans">
              Why Choose Us
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-50 mt-2">
              Why Choose Sai Samarth Furniture?
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-sans text-stone-400 text-sm sm:text-base leading-relaxed">
              We make strong, real wood furniture locally in Kolhar. Direct shop prices with no middleman margins.
            </p>
          </div>
        </div>

        {/* Features Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" id="why-us-grid">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-stone-850 border border-stone-800 p-6 rounded-xl flex flex-col justify-between h-64 hover:border-stone-750 transition-all duration-300"
              id={`why-us-item-${item.id}`}
            >
              <div className="p-3 bg-stone-800 rounded-xl w-fit">
                {getFeatureIcon(item.iconName)}
              </div>
              
              <div>
                <h3 className="font-serif text-base font-bold text-stone-100 mb-2">
                  {item.title}
                </h3>
                <p className="font-sans text-xs text-stone-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Quality Seal indicators */}
              <div className="flex items-center gap-1.5 text-[10px] font-sans text-amber-500 font-bold uppercase tracking-wider pt-3 border-t border-stone-800/85">
                <Sparkles className="h-3 w-3" />
                <span>100% Guaranteed</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
