import { useState, useEffect } from 'react';
import { Sofa, ShoppingBag, Menu, X, Phone, MessageCircle } from 'lucide-react';
import { SHOWROOM_CONTACT } from '../data/furnitureData';
import VisitorCounterButton from './VisitorCounter';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
  cartCount: number;
  onOpenCart: () => void;
}

export default function Navbar({ onNavigate, activeSection, cartCount, onOpenCart }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Categories', id: 'categories' },
    { label: 'Collection', id: 'collection' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Why Us', id: 'why-us' },
    { label: 'Testimonials', id: 'testimonials' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-stone-50/95 backdrop-blur-md shadow-sm border-b border-stone-200/50 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleItemClick('home')}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
            id="nav-logo-btn"
          >
            <div className="p-2 bg-stone-900 text-stone-100 rounded-lg group-hover:bg-amber-800 transition-colors duration-300">
              <Sofa className="h-5 w-5" />
            </div>
            <div>
              <span className="block font-serif text-lg sm:text-xl font-bold text-stone-900 tracking-wide">
                SAI SAMARTH FURNITURE
              </span>
              <span className="block text-[10px] tracking-widest text-stone-500 font-sans uppercase -mt-1 font-semibold">
                Premium Local Furniture
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" id="desktop-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`font-sans text-sm tracking-medium font-medium transition-colors cursor-pointer relative py-1 focus:outline-none ${
                  activeSection === item.id
                    ? 'text-amber-800'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
                id={`nav-link-${item.id}`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-amber-800 rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Contact & Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <VisitorCounterButton />

            <a
              href={`tel:${SHOWROOM_CONTACT.phone.replace(/[^0-9]/g, '')}`}
              className="flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-stone-950 transition-colors bg-stone-200/50 hover:bg-stone-200 px-3 py-1.5 rounded-full"
              id="nav-phone-link"
            >
              <Phone className="h-3.5 w-3.5 text-stone-500" />
              <span>{SHOWROOM_CONTACT.phone}</span>
            </a>
            
            <button
              onClick={onOpenCart}
              className="relative p-2 text-stone-700 hover:text-stone-950 hover:bg-stone-100 rounded-full transition-colors cursor-pointer focus:outline-none"
              id="nav-cart-btn"
              aria-label="View Inquiries"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-amber-800 text-stone-100 text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu & Cart Trigger */}
          <div className="flex sm:hidden items-center gap-1.5">
            <VisitorCounterButton />
            <button
              onClick={onOpenCart}
              className="relative p-2 text-stone-700 hover:text-stone-950 hover:bg-stone-100 rounded-full transition-colors cursor-pointer focus:outline-none"
              id="mobile-nav-cart-btn"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-amber-800 text-stone-100 text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-stone-700 hover:text-stone-950 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer focus:outline-none"
              id="nav-menu-toggle"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-stone-50 border-b border-stone-200/80 shadow-lg px-4 py-6 flex flex-col gap-4" id="mobile-menu-drawer">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`text-left font-sans text-base font-semibold py-1 focus:outline-none ${
                  activeSection === item.id ? 'text-amber-800 pl-2 border-l-2 border-amber-800' : 'text-stone-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="h-[1px] bg-stone-200/80 my-2" />
          <div className="flex flex-col gap-3">
            <a
              href={`tel:${SHOWROOM_CONTACT.phone.replace(/[^0-9]/g, '')}`}
              className="flex items-center justify-center gap-2 text-sm font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 py-2.5 rounded-lg transition-colors"
            >
              <Phone className="h-4 w-4 text-stone-500" />
              <span>Call Us: {SHOWROOM_CONTACT.phone}</span>
            </a>
            <a
              href={`https://wa.me/${SHOWROOM_CONTACT.whatsappNumber.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-sm font-semibold text-stone-100 bg-emerald-700 hover:bg-emerald-800 py-2.5 rounded-lg transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
