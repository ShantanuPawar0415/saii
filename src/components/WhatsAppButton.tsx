import { MessageCircle, Phone } from 'lucide-react';
import { SHOWROOM_CONTACT } from '../data/furnitureData';

export default function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${SHOWROOM_CONTACT.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    "Hi Sai Samarth Furniture! I have a question about your handcrafted solid wood furniture."
  )}`;

  const callUrl = `tel:${SHOWROOM_CONTACT.phone.replace(/[^0-9]/g, '')}`;

  return (
    <>
      {/* Mobile Sticky Bottom Action Bar (visible on mobile phones) */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-stone-900/95 backdrop-blur-md border-t border-stone-800 p-2.5 flex items-center gap-2.5 shadow-2xl" id="mobile-bottom-action-bar">
        {/* Mobile Call Button */}
        <a
          href={callUrl}
          className="flex-1 bg-amber-700 active:bg-amber-800 text-stone-50 py-3 px-3 rounded-xl font-sans font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-colors"
          id="mobile-sticky-call-btn"
        >
          <Phone className="h-4 w-4" />
          <span>Call Now</span>
        </a>

        {/* Mobile WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-emerald-600 active:bg-emerald-700 text-stone-50 py-3 px-3 rounded-xl font-sans font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-colors"
          id="mobile-sticky-whatsapp-btn"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Desktop Floating Action Stack (visible on sm and larger screens) */}
      <div className="hidden sm:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3" id="floating-actions-container">
        {/* Floating Call Button */}
        <div className="flex items-center gap-2.5">
          <span className="bg-stone-900/95 text-stone-100 text-[10px] font-sans font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-md border border-stone-800">
            Call Showroom
          </span>
          <a
            href={callUrl}
            className="bg-amber-800 hover:bg-amber-900 hover:scale-105 active:scale-95 text-stone-50 h-12 w-12 rounded-full flex items-center justify-center shadow-xl shadow-amber-950/20 transition-all duration-300 focus:outline-none cursor-pointer"
            id="floating-call-btn"
            aria-label="Call Showroom"
          >
            <Phone className="h-5 w-5" />
          </a>
        </div>

        {/* Floating WhatsApp Button */}
        <div className="flex items-center gap-2.5">
          <span className="bg-stone-900/95 text-stone-100 text-[10px] font-sans font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-md border border-stone-800">
            WhatsApp Chat
          </span>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-700 hover:scale-105 active:scale-95 text-stone-50 h-14 w-14 rounded-full flex items-center justify-center shadow-xl shadow-emerald-950/20 transition-all duration-300 relative group cursor-pointer focus:outline-none"
            id="floating-whatsapp-btn"
            aria-label="Contact via WhatsApp"
          >
            <span className="absolute inset-0 rounded-full bg-emerald-600 animate-ping opacity-15 group-hover:opacity-0 transition-opacity" />
            <MessageCircle className="h-7 w-7" />
          </a>
        </div>
      </div>
    </>
  );
}
