import { motion, AnimatePresence } from 'motion/react';
import { X, MessageCircle, Trash2, ShoppingBag, ExternalLink, Calendar, ShieldCheck, Heart } from 'lucide-react';
import { Product } from '../types';
import { SHOWROOM_CONTACT } from '../data/furnitureData';

interface InquiryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: Array<{ product: Product; selectedColor: string; selectedFinish: string }>;
  onRemoveItem: (index: number) => void;
  onClearAll: () => void;
}

export default function InquiryDrawer({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onClearAll
}: InquiryDrawerProps) {
  
  const getBulkWhatsAppUrl = () => {
    let text = `Hi Pravara Furniture! I am planning a local home setup and would love a custom workshop quote for the following configured pieces:

`;
    
    items.forEach((item, index) => {
      text += `*${index + 1}. ${item.product.name}*
- Price: ₹${item.product.price.toLocaleString()}
- Color/Upholstery: ${item.selectedColor}
- Wood/Frame Finish: ${item.selectedFinish}
- Est. Sizing: ${item.product.dimensions}

`;
    });

    const total = items.reduce((sum, item) => sum + item.product.price, 0);
    text += `*Total Project Estimate*: ₹${total.toLocaleString()}

Could you please let me know current wood stock availability, white-glove delivery dates to my local address, and if you offer custom bundle rates? Thank you!`;

    return `https://wa.me/${SHOWROOM_CONTACT.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(text)}`;
  };

  const totalPrice = items.reduce((sum, item) => sum + item.product.price, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" id="inquiry-drawer-overlay">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-stone-950/50 backdrop-blur-sm"
          />

          {/* Drawer Body */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-screen max-w-md bg-stone-50 h-full shadow-2xl flex flex-col justify-between border-l border-stone-200"
              id="inquiry-drawer-body"
            >
              {/* Header */}
              <div className="p-6 bg-white border-b border-stone-200 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-amber-800 text-stone-100 rounded-lg">
                    <ShoppingBag className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-bold text-stone-900">Room Planner Ledger</h3>
                    <p className="font-sans text-[10px] text-stone-500 font-semibold uppercase tracking-wider mt-0.5">
                      {items.length} Custom Configurations
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 hover:bg-stone-100 text-stone-500 hover:text-stone-700 rounded-full transition-colors cursor-pointer focus:outline-none"
                  aria-label="Close Room Planner"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {items.length > 0 ? (
                  <>
                    <div className="flex items-center justify-between text-xs font-sans text-stone-500 font-semibold uppercase tracking-wide border-b border-stone-200/60 pb-2">
                      <span>Configured Items</span>
                      <button
                        onClick={onClearAll}
                        className="text-stone-400 hover:text-amber-800 transition-colors focus:outline-none cursor-pointer"
                      >
                        Clear All
                      </button>
                    </div>

                    <div className="space-y-4">
                      {items.map((item, index) => (
                        <div
                          key={`${item.product.id}-${index}`}
                          className="bg-white p-4 rounded-xl border border-stone-200/80 flex items-start gap-4 hover:border-stone-300 transition-colors"
                        >
                          {/* Image Thumbnail */}
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="h-16 w-16 object-cover rounded-lg bg-stone-100"
                            referrerPolicy="no-referrer"
                          />

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <h4 className="font-serif text-sm font-bold text-stone-900 truncate">
                              {item.product.name}
                            </h4>
                            
                            <p className="font-sans text-[11px] text-stone-500 mt-1">
                              <strong>Color</strong>: {item.selectedColor}
                            </p>
                            <p className="font-sans text-[11px] text-stone-500 mt-0.5">
                              <strong>Timber</strong>: {item.selectedFinish}
                            </p>

                            <div className="flex items-center justify-between mt-3 pt-2 border-t border-stone-100">
                              <span className="font-serif text-xs font-bold text-stone-800">
                                ₹{item.product.price.toLocaleString()}
                              </span>
                              
                              <button
                                onClick={() => onRemoveItem(index)}
                                className="text-stone-400 hover:text-red-700 p-1 rounded transition-colors cursor-pointer focus:outline-none"
                                title="Remove item"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Local delivery indicators info card */}
                    <div className="p-4 bg-amber-50/50 border border-amber-800/10 rounded-xl space-y-2 text-xs font-sans text-amber-900 leading-relaxed">
                      <div className="flex items-center gap-2 font-bold text-amber-800 uppercase tracking-wide text-[10px]">
                        <Calendar className="h-4 w-4 text-amber-800" />
                        <span>White-Glove Local Perks</span>
                      </div>
                      <p className="text-[11px] text-stone-600">
                        Since you are in our local area, this custom project qualifies for free assembly and full installation setup directly by our carpenters.
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center py-20 max-w-xs mx-auto">
                    <ShoppingBag className="h-12 w-12 text-stone-300 mb-4" />
                    <h4 className="font-serif text-base font-semibold text-stone-700">Ledger is Empty</h4>
                    <p className="font-sans text-xs text-stone-500 mt-2 leading-relaxed">
                      Explore our collections and tap "Add to Room Planner" to gather items for a personalized interior layout consultation.
                    </p>
                    <button
                      onClick={onClose}
                      className="mt-5 px-4 py-2 bg-stone-900 hover:bg-amber-800 text-stone-50 font-sans text-xs font-bold rounded-lg transition-colors cursor-pointer"
                    >
                      Browse Collections
                    </button>
                  </div>
                )}
              </div>

              {/* Footer / CTA Block */}
              {items.length > 0 && (
                <div className="p-6 bg-white border-t border-stone-200 space-y-4">
                  {/* Total pricing estimate */}
                  <div className="flex items-center justify-between font-serif text-sm">
                    <span className="text-stone-500 font-sans font-medium text-xs uppercase tracking-wide">
                      Project Estimate:
                    </span>
                    <span className="text-xl font-bold text-stone-900">
                      ₹{totalPrice.toLocaleString()}
                    </span>
                  </div>

                  {/* Bulk Quote button */}
                  <div className="space-y-2">
                    <a
                      href={getBulkWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-sans font-bold text-xs py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-emerald-950/15"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Request Bulk Quote via WhatsApp</span>
                    </a>
                    
                    <p className="text-[10px] text-stone-400 text-center font-sans">
                      This will open WhatsApp with your configured wood species and colors ready to review with our craftsmen.
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
