import { useState, FormEvent } from 'react';
import { Sofa, Mail, Phone, MapPin, ExternalLink, ArrowRight, Check } from 'lucide-react';
import { SHOWROOM_CONTACT } from '../data/furnitureData';
import { VisitorFooterBadge } from './VisitorCounter';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  const footerLinks = [
    { label: 'Showroom Home', id: 'home' },
    { label: 'Craft Philosophy', id: 'about' },
    { label: 'Product Categories', id: 'categories' },
    { label: 'Heirloom Catalog', id: 'collection' },
    { label: 'Real Home Gallery', id: 'gallery' },
    { label: 'Meet the Woodwrights', id: 'why-us' },
    { label: 'Customer Testimonials', id: 'testimonials' },
    { label: 'Contact Showroom', id: 'contact' },
  ];

  return (
    <footer className="bg-stone-950 text-stone-100 pt-16 pb-12 border-t border-stone-900" id="showroom-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Split Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-stone-900">
          
          {/* Brand block (Col 4) */}
          <div className="md:col-span-4 space-y-5">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
            >
              <div className="p-2 bg-amber-800 text-stone-100 rounded-lg">
                <Sofa className="h-5 w-5" />
              </div>
              <div>
                <span className="block font-serif text-lg font-bold text-stone-50 tracking-wide">
                  SAI SAMARTH FURNITURE
                </span>
                <span className="block text-[10px] tracking-widest text-stone-500 font-sans uppercase -mt-0.5 font-bold">
                  Premium Local Furniture
                </span>
              </div>
            </button>

            <p className="font-sans text-xs text-stone-400 leading-relaxed max-w-sm">
              We handcraft modern solid-wood furniture and bespoke seating designed to center your living rooms, bedrooms, and offices in lasting organic beauty. Sustainably sourced, locally carved.
            </p>

            <div className="flex items-center gap-4 text-xs font-sans text-stone-400">
              <span className="font-semibold text-amber-500">Local Workshop:</span>
              <span>Maharashtra, India</span>
            </div>
          </div>

          {/* Quick Links block (Col 3) */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-serif text-xs font-bold text-stone-100 uppercase tracking-wider">
              Showroom Index
            </h3>
            <ul className="grid grid-cols-1 gap-2.5">
              {footerLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="font-sans text-xs text-stone-400 hover:text-amber-500 transition-colors text-left focus:outline-none cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & Contact block (Col 2) */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="font-serif text-xs font-bold text-stone-100 uppercase tracking-wider">
              Guild Contact
            </h3>
            <ul className="space-y-3 font-sans text-xs text-stone-400">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-stone-600 shrink-0 mt-0.5" />
                <span>{SHOWROOM_CONTACT.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-stone-600 shrink-0" />
                <a href={`tel:${SHOWROOM_CONTACT.phone.replace(/[^0-9]/g, '')}`} className="hover:text-amber-500 transition-colors">{SHOWROOM_CONTACT.phone}</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-stone-600 shrink-0" />
                <span>{SHOWROOM_CONTACT.email}</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Form block (Col 3) */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-serif text-xs font-bold text-stone-100 uppercase tracking-wider">
              Workshop Ledger
            </h3>
            <p className="font-sans text-xs text-stone-400 leading-relaxed">
              Subscribe to receive notice of local wood arrivals, workshop clearances, and early styling blogs.
            </p>

            {subscribed ? (
              <div className="bg-emerald-950/40 border border-emerald-900/60 p-3 rounded-lg flex items-center gap-2 text-xs font-sans text-emerald-400">
                <Check className="h-4 w-4 shrink-0" />
                <span>Joined ledger! Check your inbox soon.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative flex">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="w-full pl-3.5 pr-10 py-2 bg-stone-900 border border-stone-800 rounded-lg text-xs font-sans text-stone-200 placeholder-stone-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1/2 -translate-y-1/2 p-1.5 bg-stone-800 hover:bg-amber-800 text-stone-100 rounded-md transition-colors cursor-pointer"
                  aria-label="Submit newsletter"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom copyright block */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <p className="font-sans text-[10px] text-stone-500">
              &copy; {new Date().getFullYear()} Sai Samarth Furniture. All rights reserved.
            </p>
            <VisitorFooterBadge />
          </div>

          <div className="flex items-center gap-4 text-[10px] font-sans text-stone-500">
            <a href="#" className="hover:text-amber-500 transition-colors">Privacy Policy</a>
            <span className="text-stone-800">•</span>
            <a href="#" className="hover:text-amber-500 transition-colors">Terms of Craft</a>
            <span className="text-stone-800">•</span>
            <a
              href="https://google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-500 transition-colors flex items-center gap-0.5"
            >
              <span>Verify Timber Logs</span>
              <ExternalLink className="h-2.5 w-2.5" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
