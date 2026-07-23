import { motion } from 'motion/react';
import { TESTIMONIALS } from '../data/furnitureData';
import { Star, Quote, MapPin } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-stone-100 border-b border-stone-200/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold text-amber-800 tracking-wider uppercase font-sans">
            Showroom Reviews
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight mt-2 mb-4">
            Loved By Local Families
          </h2>
          <p className="font-sans text-stone-600 text-sm sm:text-base leading-relaxed">
            Read what local customers near Kolhar say about our furniture quality and service.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="testimonials-grid">
          {TESTIMONIALS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200/80 shadow-sm hover:shadow-lg transition-all duration-300 relative flex flex-col justify-between"
              id={`testimonial-card-${item.id}`}
            >
              {/* Giant decorative quotation mark */}
              <div className="absolute top-6 right-6 text-stone-100 p-1">
                <Quote className="h-10 w-10 text-stone-200/50" />
              </div>

              <div className="relative z-10">
                {/* Five star rating */}
                <div className="flex items-center gap-1 mb-5">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>

                {/* Comment */}
                <p className="font-sans text-stone-600 text-sm sm:text-base leading-relaxed italic mb-6">
                  "{item.comment}"
                </p>
              </div>

              {/* Customer Info Card */}
              <div className="flex items-center gap-4 pt-5 border-t border-stone-100">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="h-11 w-11 rounded-full object-cover border border-stone-200"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-serif text-sm font-bold text-stone-900">
                    {item.name}
                  </h4>
                  <p className="font-sans text-[11px] text-stone-500 leading-none mt-1">
                    {item.role}
                  </p>
                  <div className="flex items-center gap-1 text-[10px] font-sans text-stone-400 mt-1.5 font-semibold">
                    <MapPin className="h-3 w-3 text-stone-400 shrink-0" />
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
