import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, Star, X, MessageCircle, Ruler, Box, Sparkles, Check, CheckCircle2, ChevronRight, ShoppingBag } from 'lucide-react';
import { PRODUCTS, SHOWROOM_CONTACT } from '../data/furnitureData';
import { Product } from '../types';

interface ProductCatalogProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onAddToInquiry: (product: Product, options: { color: string; finish: string }) => void;
  inquiryList: Array<{ product: Product; selectedColor: string; selectedFinish: string }>;
}

export default function ProductCatalog({
  selectedCategory,
  onSelectCategory,
  onAddToInquiry,
  inquiryList
}: ProductCatalogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState(120000);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Options State for the detail Modal
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedFinish, setSelectedFinish] = useState('');
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  // Categories list for filtering
  const categories: Array<'All' | Product['category']> = ['All', 'Sofas', 'Beds', 'Wardrobes', 'Dining Tables', 'Office Furniture'];

  // Handle open details modal
  const handleOpenDetails = (product: Product) => {
    setSelectedProduct(product);
    setSelectedColor(product.colors[0]);
    setSelectedFinish(product.colors.length > 0 ? 'Natural Teak' : 'No option');
  };

  // Filtered Products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.materials.some(m => m.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchPrice = p.price <= maxPrice;
      return matchCategory && matchSearch && matchPrice;
    });
  }, [selectedCategory, searchQuery, maxPrice]);

  const handleAddToInquiryClick = () => {
    if (!selectedProduct) return;
    onAddToInquiry(selectedProduct, { color: selectedColor, finish: selectedFinish });
    setShowSuccessToast(true);
    setTimeout(() => {
      setShowSuccessToast(false);
    }, 3000);
  };

  const getWhatsAppInquiryUrl = (product: Product, color: string, finish: string) => {
    const text = `Hi Pravara Furniture! I am interested in the custom configured *${product.name}* (₹${product.price.toLocaleString()}) with the following finishes:
- *Color/Upholstery*: ${color}
- *Wood Finish*: ${finish}

Could you please let me know current workshop production timelines and local delivery availability for this model? Thank you!`;
    return `https://wa.me/${SHOWROOM_CONTACT.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="collection" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs font-semibold text-amber-800 tracking-wider uppercase font-sans">
              Handcrafted Catalog
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight mt-1">
              Explore Our Showroom Pieces
            </h2>
            <p className="font-sans text-stone-500 text-sm mt-2 max-w-xl">
              All collections are available for viewing and testing at our Kolhar Budruk showroom. Inquire online to custom order your species, upholstery, and sizes.
            </p>
          </div>

          {/* Quick Stats Indicator */}
          <div className="flex items-center gap-2 bg-stone-200/55 px-4 py-2 rounded-lg border border-stone-200/40">
            <Sparkles className="h-4 w-4 text-amber-800" />
            <span className="font-sans text-xs text-stone-700 font-semibold whitespace-nowrap">
              {filteredProducts.length} Premium Options Loaded
            </span>
          </div>
        </div>

        {/* Filters and Controls Block */}
        <div className="bg-white rounded-xl border border-stone-200/80 p-5 shadow-sm mb-10 flex flex-col lg:flex-row gap-6 items-stretch lg:items-center justify-between" id="filter-controls">
          
          {/* Categories Horizontal Tabs */}
          <div className="flex flex-wrap gap-2" id="filter-category-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`px-4 py-2 rounded-full font-sans text-xs font-semibold tracking-wide transition-all cursor-pointer focus:outline-none ${
                  selectedCategory === cat
                    ? 'bg-amber-800 text-stone-50 shadow-md shadow-amber-950/10'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-900'
                }`}
                id={`tab-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search and Price Slider */}
          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
            
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sofa, bed, wood types..."
                className="w-full pl-10 pr-4 py-2 bg-stone-100 border border-stone-200 rounded-lg text-sm font-sans focus:outline-none focus:ring-1 focus:ring-amber-800 focus:bg-white transition-all text-stone-800"
                id="product-search-input"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 p-0.5"
                  aria-label="Clear Search"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            {/* Price Filter Slider */}
            <div className="flex items-center gap-3 bg-stone-100 rounded-lg px-3.5 py-2 border border-stone-200">
              <span className="font-sans text-xs text-stone-500 font-medium whitespace-nowrap">Max Price:</span>
              <input
                type="range"
                min="10000"
                max="120000"
                step="2000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-24 sm:w-32 accent-amber-800 h-1 bg-stone-300 rounded-lg appearance-none cursor-pointer"
                id="price-range-slider"
              />
              <span className="font-mono text-xs font-bold text-stone-900 whitespace-nowrap">
                ₹{maxPrice.toLocaleString()}
              </span>
            </div>

          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" id="product-grid">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((p, index) => {
              const inInquiryList = inquiryList.some(item => item.product.id === p.id);
              return (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  className="group bg-white rounded-xl border border-stone-200/60 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                  id={`product-card-${p.id}`}
                >
                  {/* Image Frame with Badges */}
                  <div className="relative aspect-4/3 overflow-hidden bg-stone-100">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    {p.isFeatured && (
                      <span className="absolute top-4 left-4 bg-stone-900 text-stone-100 text-[10px] font-sans font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-md">
                        Featured Guild
                      </span>
                    )}
                    
                    {/* Hover Quick View Overlay */}
                    <div className="absolute inset-0 bg-stone-950/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button
                        onClick={() => handleOpenDetails(p)}
                        className="bg-white text-stone-900 font-sans text-xs font-bold px-5 py-2.5 rounded-lg shadow-lg hover:bg-stone-50 transition-all cursor-pointer focus:outline-none"
                      >
                        Customize & Inquire
                      </button>
                    </div>
                  </div>

                  {/* Product Details info card */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] uppercase font-bold text-stone-400 font-sans tracking-widest">
                          {p.category}
                        </span>
                        {/* Rating Display */}
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                          <span className="font-mono text-xs font-bold text-stone-700">{p.rating}</span>
                          <span className="font-sans text-[10px] text-stone-400">({p.reviewsCount})</span>
                        </div>
                      </div>

                      <h3 className="font-serif text-lg font-bold text-stone-900 group-hover:text-amber-800 transition-colors leading-tight mb-2">
                        {p.name}
                      </h3>
                      
                      <p className="font-sans text-xs text-stone-500 leading-relaxed line-clamp-2">
                        {p.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-stone-100 mt-2">
                      <div>
                        <span className="block text-[10px] font-sans text-stone-400 uppercase font-bold tracking-wider">
                          Handbuilt Price
                        </span>
                        <span className="font-serif text-lg font-extrabold text-stone-900">
                          ₹{p.price.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {inInquiryList && (
                          <span className="p-1 bg-emerald-50 text-emerald-600 rounded-full" title="Added to room plan">
                            <Check className="h-4 w-4" />
                          </span>
                        )}
                        <button
                          onClick={() => handleOpenDetails(p)}
                          className="px-4 py-2 bg-stone-900 hover:bg-amber-800 text-stone-50 font-sans text-xs font-bold rounded-lg transition-colors cursor-pointer focus:outline-none"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="col-span-1 sm:col-span-2 lg:col-span-3 text-center py-20 bg-white rounded-2xl border border-stone-200 border-dashed max-w-lg mx-auto w-full mt-6">
              <SlidersHorizontal className="h-10 w-10 text-stone-300 mx-auto mb-4" />
              <h3 className="font-serif text-lg font-semibold text-stone-800">No Showroom Pieces Match</h3>
              <p className="font-sans text-stone-500 text-sm mt-2 max-w-sm mx-auto">
                Try widening your price range or clearing search keywords. We can custom build any idea you have!
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  onSelectCategory('All');
                  setMaxPrice(120000);
                }}
                className="mt-5 px-5 py-2 bg-stone-900 text-stone-50 font-sans text-xs font-semibold rounded-lg hover:bg-amber-800 transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>

        {/* Product Details & Configuration Modal */}
        <AnimatePresence>
          {selectedProduct && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" id="product-detail-modal-overlay">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProduct(null)}
                className="absolute inset-0 bg-stone-950/60 backdrop-blur-sm"
              />

              {/* Modal Body */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="relative bg-stone-50 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200 flex flex-col md:flex-row z-10"
                id="product-detail-modal"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 z-20 p-1.5 bg-white/90 hover:bg-stone-200 text-stone-800 rounded-full transition-colors shadow-sm cursor-pointer focus:outline-none border border-stone-200"
                  aria-label="Close modal"
                >
                  <X className="h-5 w-5" />
                </button>

                {/* Left Side: Product Imagery & Badges */}
                <div className="w-full md:w-1/2 relative bg-stone-100 flex flex-col justify-center min-h-[300px] md:min-h-full">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover absolute inset-0"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Category overlay tab */}
                  <span className="absolute top-4 left-4 bg-stone-900/90 text-stone-50 text-[10px] font-sans font-bold tracking-widest uppercase px-3 py-1 rounded-md">
                    {selectedProduct.category}
                  </span>
                </div>

                {/* Right Side: Configuration & Story Details */}
                <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-y-auto bg-white border-l border-stone-200/50">
                  <div>
                    {/* Header Details */}
                    <div className="flex items-center gap-1.5 mb-1 text-amber-800 font-sans text-xs font-semibold">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Certified Indian Timber Handcraft</span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 leading-tight mb-2">
                      {selectedProduct.name}
                    </h3>

                    {/* Price and Rating Row */}
                    <div className="flex items-center gap-4 mb-4 pb-4 border-b border-stone-100">
                      <span className="font-serif text-2xl font-black text-stone-900">
                        ₹{selectedProduct.price.toLocaleString()}
                      </span>
                      <div className="h-4 w-[1px] bg-stone-300" />
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                        <span className="font-mono text-sm font-bold text-stone-800">{selectedProduct.rating}</span>
                        <span className="font-sans text-xs text-stone-400">({selectedProduct.reviewsCount} customer reviews)</span>
                      </div>
                    </div>

                    {/* Story description */}
                    <p className="font-sans text-stone-600 text-sm leading-relaxed mb-6">
                      {selectedProduct.description}
                    </p>

                    {/* Specifications List */}
                    <div className="grid grid-cols-2 gap-4 mb-6 bg-stone-50 p-4 rounded-xl border border-stone-200/60 text-xs font-sans text-stone-700">
                      <div className="flex items-center gap-2">
                        <Ruler className="h-4 w-4 text-stone-400" />
                        <div>
                          <span className="block text-[9px] uppercase font-bold text-stone-400">Dimensions</span>
                          <span className="font-semibold text-stone-800">{selectedProduct.dimensions}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Box className="h-4 w-4 text-stone-400" />
                        <div>
                          <span className="block text-[9px] uppercase font-bold text-stone-400">Joinery Species</span>
                          <span className="font-semibold text-stone-800">{selectedProduct.materials[0]}</span>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Custom Configuration Fields */}
                    <div className="space-y-4 mb-6">
                      {/* Color Option Selector */}
                      <div>
                        <span className="block text-xs font-semibold text-stone-700 uppercase tracking-wide mb-2">
                          1. Select Color / Fabric Finish: <strong className="text-stone-900 font-bold">{selectedColor}</strong>
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {selectedProduct.colors.map((color) => (
                            <button
                              key={color}
                              onClick={() => setSelectedColor(color)}
                              className={`px-3 py-1.5 rounded-lg border text-xs font-sans transition-all cursor-pointer focus:outline-none ${
                                selectedColor === color
                                  ? 'border-stone-900 bg-stone-900 text-white font-bold'
                                  : 'border-stone-200 hover:border-stone-400 text-stone-600 hover:bg-stone-50'
                              }`}
                            >
                              {color}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Wood Finish Selector */}
                      <div>
                        <span className="block text-xs font-semibold text-stone-700 uppercase tracking-wide mb-2">
                          2. Select Solid Timber Finish: <strong className="text-stone-900 font-bold">{selectedFinish}</strong>
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {['Natural Oak', 'Honey Walnut', 'Smoked Charcoal Stained'].map((finish) => (
                            <button
                              key={finish}
                              onClick={() => setSelectedFinish(finish)}
                              className={`px-3 py-1.5 rounded-lg border text-xs font-sans transition-all cursor-pointer focus:outline-none ${
                                selectedFinish === finish
                                  ? 'border-stone-900 bg-stone-900 text-white font-bold'
                                  : 'border-stone-200 hover:border-stone-400 text-stone-600 hover:bg-stone-50'
                              }`}
                            >
                              {finish}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Key Handcraft highlights */}
                    <div className="mb-6">
                      <span className="block text-xs font-semibold text-stone-700 uppercase tracking-wide mb-2">
                        Premium Bench-Built Features:
                      </span>
                      <ul className="space-y-1.5">
                        {selectedProduct.features.map((feat, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-stone-600 font-sans">
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Inquiry Actions Block */}
                  <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row gap-3">
                    
                    {/* Add to Room Planner list */}
                    <button
                      onClick={handleAddToInquiryClick}
                      className="flex-1 px-5 py-3.5 bg-stone-900 hover:bg-stone-850 text-stone-100 font-sans font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      <span>Add to Room Planner Inquiry</span>
                    </button>

                    {/* Direct WhatsApp button */}
                    <a
                      href={getWhatsAppInquiryUrl(selectedProduct, selectedColor, selectedFinish)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white font-sans font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/15"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Inquire on WhatsApp</span>
                    </a>

                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Success Toast Notification */}
        <AnimatePresence>
          {showSuccessToast && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="fixed bottom-24 right-6 z-50 bg-stone-900 text-stone-100 px-5 py-4 rounded-xl shadow-2xl border border-stone-800 flex items-center gap-3 font-sans max-w-sm"
              id="success-toast-notice"
            >
              <div className="p-1 bg-emerald-500/20 text-emerald-400 rounded-full">
                <Check className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-stone-100">Added to Room Planner!</h4>
                <p className="text-[10px] text-stone-400 mt-0.5">Click the cart bag icon in the header to review and send a bulk local quote request.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
