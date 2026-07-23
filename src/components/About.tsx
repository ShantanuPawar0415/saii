import { motion } from 'motion/react';
import { Hammer, Trees, ShieldCheck, Award } from 'lucide-react';
import showroomImgUrl from '../assets/images/furniture_showroom_about_1784650458280.jpg';

export default function About() {
  const fallbackShowroomImg = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000';

  const pillars = [
    {
      icon: <Hammer className="h-5 w-5 text-amber-800" />,
      title: "Interlocking Joinery",
      desc: "No quick nails. We employ timeless mortise-and-tenon joints for unrivaled structural strength."
    },
    {
      icon: <Trees className="h-5 w-5 text-amber-800" />,
      title: "Sustainable Woods",
      desc: "Our forest-to-home protocol guarantees trees are replanted and timber is responsibly milled."
    },
    {
      icon: <ShieldCheck className="h-5 w-5 text-amber-800" />,
      title: "Stain-Safe Linens",
      desc: "Upholstery is coated in liquid-repelling shield technology, keeping spills from penetrating."
    }
  ];

  return (
    <section id="about" className="py-24 bg-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Story Telling */}
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold text-amber-800 tracking-wider uppercase font-sans">
              About Our Shop
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight mt-2 mb-6">
              Strong Wood Furniture For Local Families
            </h2>
            
            <div className="space-y-4 font-sans text-stone-600 text-base leading-relaxed">
              <p>
                At <strong className="text-stone-900 font-medium">Sai Samarth Furniture</strong>, we make strong and long-lasting solid wood furniture. For over 30 years, we have been serving local families with top quality sofas, beds, wardrobes, and dining tables.
              </p>
              <p>
                We use real solid Indian timber — CP Teakwood (Sagwan), Sheesham (Rosewood), and Mango wood. No weak particle board or thin cardboard.
              </p>
              <p>
                Visit our shop in Kolhar to check real wood quality, test seating comfort, and order custom sizes made for your home.
              </p>
            </div>

            {/* Core Craft Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 pt-8 border-t border-stone-200" id="about-pillars">
              {pillars.map((p, idx) => (
                <div key={idx} className="flex flex-col gap-2">
                  <div className="p-2 bg-amber-50 rounded-lg w-fit">
                    {p.icon}
                  </div>
                  <h4 className="font-serif text-sm font-bold text-stone-900">{p.title}</h4>
                  <p className="font-sans text-xs text-stone-500 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Visual Showroom Frame */}
          <div className="lg:col-span-5 relative" id="about-showroom-card">
            <div className="absolute -inset-4 bg-amber-800/5 rounded-2xl transform rotate-3 z-0" />
            <div className="relative bg-white p-3 rounded-2xl shadow-xl shadow-stone-900/5 z-10 border border-stone-100">
              <img
                src={showroomImgUrl}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (target.src !== fallbackShowroomImg) {
                    target.src = fallbackShowroomImg;
                  }
                }}
                alt="Inside the Sai Samarth Furniture showroom in Kolhar Budruk"
                className="w-full aspect-4/3 object-cover rounded-xl"
                referrerPolicy="no-referrer"
              />
              
              {/* Highlight Label overlay */}
              <div className="absolute bottom-6 right-6 bg-stone-900 text-stone-100 px-4 py-3 rounded-xl shadow-lg flex items-center gap-3">
                <div className="p-1.5 bg-amber-800 rounded-lg text-amber-100">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-sans text-stone-400">Trusted Local Shop</div>
                  <div className="text-xs font-serif font-semibold text-stone-100">Serving Maharashtra Since 1994</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
