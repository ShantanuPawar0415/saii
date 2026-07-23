import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Categories from './components/Categories';
import ProductCatalog from './components/ProductCatalog';
import Gallery from './components/Gallery';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import ContactMap from './components/ContactMap';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';
import InquiryDrawer from './components/InquiryDrawer';
import { Product } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Room Planner/Inquiry list State
  const [inquiryList, setInquiryList] = useState<Array<{ product: Product; selectedColor: string; selectedFinish: string }>>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Smooth Scroll Navigation Handler
  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80; // height of fixed navbar
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
  };

  // Handles clicking a category from Hero, Navbar, or Categories block
  const handleSelectCategory = (categoryName: string) => {
    setSelectedCategory(categoryName);
    // Smooth scroll down to the product catalog
    handleNavigate('collection');
  };

  // Add to the Room Plan cart
  const handleAddToInquiry = (product: Product, options: { color: string; finish: string }) => {
    setInquiryList((prev) => [
      ...prev,
      {
        product,
        selectedColor: options.color,
        selectedFinish: options.finish,
      }
    ]);
  };

  // Remove single item from room plan
  const handleRemoveInquiryItem = (index: number) => {
    setInquiryList((prev) => prev.filter((_, idx) => idx !== index));
  };

  // Clear all planner items
  const handleClearAllInquiries = () => {
    setInquiryList([]);
  };

  // Track scroll position to update active navbar link automatically
  useEffect(() => {
    const handleScrollActiveLink = () => {
      const sections = ['home', 'about', 'categories', 'collection', 'gallery', 'why-us', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 160; // offset for triggers

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollActiveLink);
    return () => window.removeEventListener('scroll', handleScrollActiveLink);
  }, []);

  return (
    <div className="bg-stone-50 min-h-screen text-stone-900 scroll-smooth selection:bg-amber-800 selection:text-stone-100" id="main-showroom-app">
      {/* 1. Header / Navigation */}
      <Navbar
        onNavigate={handleNavigate}
        activeSection={activeSection}
        cartCount={inquiryList.length}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* 2. Hero Section */}
      <Hero
        onExploreClick={() => handleSelectCategory('All')}
        onContactClick={() => handleNavigate('contact')}
      />

      {/* 3. About Business Section */}
      <About />

      {/* 4. Product Categories */}
      <Categories onSelectCategory={handleSelectCategory} />

      {/* 5. Interactive Product Catalog (Custom Order Customizer) */}
      <ProductCatalog
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onAddToInquiry={handleAddToInquiry}
        inquiryList={inquiryList}
      />

      {/* 6. Customer Photo Gallery */}
      <Gallery />

      {/* 7. Why Choose Us (Sustainable Craftsmanship Highlights) */}
      <WhyChooseUs />

      {/* 8. Local Customer Testimonials */}
      <Testimonials />

      {/* 9. Contact form & Showroom Google Maps Embed */}
      <ContactMap />

      {/* 10. Footer Section */}
      <Footer onNavigate={handleNavigate} />

      {/* 11. Floating WhatsApp Assistance Badge */}
      <WhatsAppButton />

      {/* 12. Interactive Room Planner / Cart Inquiry Drawer */}
      <InquiryDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={inquiryList}
        onRemoveItem={handleRemoveInquiryItem}
        onClearAll={handleClearAllInquiries}
      />
    </div>
  );
}
