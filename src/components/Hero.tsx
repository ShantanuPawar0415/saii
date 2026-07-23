import { motion } from 'motion/react';
import { Compass, Sparkles, MapPin, ArrowRight } from 'lucide-react';
import { SHOWROOM_CONTACT } from '../data/furnitureData';
import heroImgUrl from '../assets/images/furniture_hero_banner_1784650439285.jpg';

interface HeroProps {
  onExploreClick: () => void;
  onContactClick: () => void;
}

export default function Hero({ onExploreClick, onContactClick }: HeroProps) {
  const fallbackHeroImg = 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1600';

  return (
    <section id="home" className="relative min-h-screen bg-stone-900 flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImgUrl}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            if (target.src !== fallbackHeroImg) {
              target.src = fallbackHeroImg;
            }
          }}
          alt="Sai Samarth Furniture living room scene with solid wood furniture"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
          id="hero-bg-image"
        />
        {/* Soft, professional gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/70 to-stone-950/40" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-2xl text-stone-100">
          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-800/80 backdrop-blur-md rounded-full text-amber-100 font-sans text-xs font-semibold mb-6"
            id="hero-badge"
          >
            <Sparkles className="h-3 w-3" />
            <span>Sai Samarth Furniture • Kolhar Budruk</span>
          </motion.div>

          {/* Strong, simple headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-stone-50 leading-[1.1] mb-6"
            id="hero-heading"
          >
            Solid Wood Furniture.<br />
            Best Quality & Low Prices.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-sans text-stone-200 text-base sm:text-lg leading-relaxed mb-8 max-w-xl"
            id="hero-paragraph"
          >
            Beautiful teakwood sofas, beds, wardrobes, and dining tables made locally in Kolhar. Strong quality at honest prices.
          </motion.p>

          {/* Solid CTAs - padding 2x vertical */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4 items-start sm:items-center"
            id="hero-actions"
          >
            <button
              onClick={onExploreClick}
              className="w-full sm:w-auto px-8 py-4 bg-amber-800 hover:bg-amber-900 text-stone-100 font-sans font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-amber-950/20 hover:shadow-xl cursor-pointer group focus:outline-none"
              id="hero-primary-btn"
            >
              <span>Explore Collection</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="https://maps.app.goo.gl/xGnHMHPECw5SyU7RA"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-stone-100/15 hover:bg-stone-100/25 text-stone-100 font-sans font-semibold rounded-lg border border-stone-400/40 hover:border-stone-100/60 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
              id="hero-secondary-btn"
            >
              <Compass className="h-4 w-4" />
              <span>Visit Local Showroom</span>
            </a>
          </motion.div>
        </div>

        {/* Floating Quick Stats - High-contrast local trust bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 sm:mt-24 grid grid-cols-1 sm:grid-cols-3 gap-6 bg-stone-900/90 backdrop-blur-md border border-stone-800 p-6 rounded-xl max-w-4xl"
          id="hero-stats-bar"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-amber-800/20 text-amber-500 rounded-lg">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-serif text-stone-100 text-base font-semibold">Kolhar Showroom</h3>
              <p className="text-stone-400 text-xs mt-0.5">Belapur Road, near Pravara High School</p>
            </div>
          </div>

          <div className="flex items-start gap-4 sm:border-l sm:border-stone-800 sm:pl-6">
            <div className="p-3 bg-amber-800/20 text-amber-500 rounded-lg">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-serif text-stone-100 text-base font-semibold">Heirloom Warranty</h3>
              <p className="text-stone-400 text-xs mt-0.5">Lifetime structural wood promise</p>
            </div>
          </div>

          <div className="flex items-start gap-4 sm:border-l sm:border-stone-800 sm:pl-6">
            <div className="p-3 bg-amber-800/20 text-amber-500 rounded-lg">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-serif text-stone-100 text-base font-semibold">Custom Tailored</h3>
              <p className="text-stone-400 text-xs mt-0.5">Choose your wood species & fabrics</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
