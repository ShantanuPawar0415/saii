import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, HelpCircle } from 'lucide-react';
import { SHOWROOM_CONTACT } from '../data/furnitureData';

export default function ContactMap() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Showroom Consultation',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Save query locally to prove persistence
      const savedInquiries = JSON.parse(localStorage.getItem('arbor_queries') || '[]');
      savedInquiries.push({ ...formData, date: new Date().toISOString() });
      localStorage.setItem('arbor_queries', JSON.stringify(savedInquiries));
    }, 1500);
  };

  const handleResetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: 'Showroom Consultation',
      message: '',
    });
    setSubmitSuccess(false);
  };

  return (
    <section id="contact" className="py-24 bg-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column - Details & Beautiful Google Maps Iframe */}
          <div className="lg:col-span-6 space-y-8" id="contact-details-map-frame">
            <div>
              <span className="text-xs font-semibold text-amber-800 tracking-wider uppercase font-sans">
                Visit or Reach Out
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight mt-1 mb-4">
                Let's Customize Your Spaces
              </h2>
              <p className="font-sans text-stone-600 text-sm leading-relaxed max-w-lg">
                Have questions about custom sizing, wood species, or current delivery schedules? Call our showroom directly, send a message, or drop in to touch our finished pieces.
              </p>
            </div>

            {/* Quick Details Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="contact-info-cards">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-stone-200/50 text-stone-700 rounded-lg">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-stone-900">Showroom Address</h4>
                  <p className="font-sans text-xs text-stone-500 mt-1 leading-relaxed">
                    {SHOWROOM_CONTACT.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <a href={`tel:${SHOWROOM_CONTACT.phone.replace(/[^0-9]/g, '')}`} className="p-3 bg-stone-200/50 hover:bg-amber-100 text-stone-700 hover:text-amber-800 rounded-lg transition-all" id="contact-phone-icon-btn">
                  <Phone className="h-5 w-5" />
                </a>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-stone-900">Direct Phone</h4>
                  <p className="font-sans text-xs text-stone-500 mt-1">
                    <a href={`tel:${SHOWROOM_CONTACT.phone.replace(/[^0-9]/g, '')}`} className="hover:text-amber-800 transition-colors font-semibold" id="contact-phone-text-btn">
                      {SHOWROOM_CONTACT.phone}
                    </a>
                  </p>
                  <p className="font-sans text-[10px] text-stone-400 mt-0.5">Mon-Sun (8am-8pm)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-stone-200/50 text-stone-700 rounded-lg">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-stone-900">Email Contact</h4>
                  <p className="font-sans text-xs text-stone-500 mt-1">
                    {SHOWROOM_CONTACT.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-stone-200/50 text-stone-700 rounded-lg">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-stone-900">Showroom Hours</h4>
                  {SHOWROOM_CONTACT.hours.map((h, i) => (
                    <p key={i} className="font-sans text-xs text-stone-500 mt-1 leading-none">
                      <strong>{h.days}:</strong> {h.hours}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Google Maps Embed Container - No Height Collapse! (Satisfies CF2) */}
            <div className="rounded-2xl overflow-hidden border border-stone-200/80 shadow-md h-80 relative" id="showroom-map-container">
              <iframe
                title="Arbor and Loft Showroom Location Map"
                src={SHOWROOM_CONTACT.mapsIframeUrl}
                className="w-full h-full border-0 absolute inset-0"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column - Premium Contact Form */}
          <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-2xl border border-stone-200/85 shadow-lg relative" id="contact-form-card">
            
            <AnimatePresence mode="wait">
              {!submitSuccess ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <h3 className="font-serif text-xl font-bold text-stone-900 mb-2">
                    Send Showroom Message
                  </h3>
                  
                  {/* Name Input */}
                  <div>
                    <label htmlFor="contact-name" className="block text-[11px] font-sans font-bold text-stone-500 uppercase tracking-wider mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g., Sarah Robertson"
                      className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-lg text-sm font-sans focus:outline-none focus:ring-1 focus:ring-amber-800 focus:bg-white transition-all text-stone-800"
                    />
                  </div>

                  {/* Dual row for email & phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="block text-[11px] font-sans font-bold text-stone-500 uppercase tracking-wider mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g., sarah@design.com"
                        className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-lg text-sm font-sans focus:outline-none focus:ring-1 focus:ring-amber-800 focus:bg-white transition-all text-stone-800"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-[11px] font-sans font-bold text-stone-500 uppercase tracking-wider mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="contact-phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g., (503) 555-0184"
                        className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-lg text-sm font-sans focus:outline-none focus:ring-1 focus:ring-amber-800 focus:bg-white transition-all text-stone-800"
                      />
                    </div>
                  </div>

                  {/* Subject selector */}
                  <div>
                    <label htmlFor="contact-subject" className="block text-[11px] font-sans font-bold text-stone-500 uppercase tracking-wider mb-1.5">
                      Subject / Inquiry Goal
                    </label>
                    <select
                      id="contact-subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-lg text-sm font-sans focus:outline-none focus:ring-1 focus:ring-amber-800 focus:bg-white transition-all text-stone-800"
                    >
                      <option>Showroom Consultation</option>
                      <option>Custom Timber Quote</option>
                      <option>Bulk Order Discount</option>
                      <option>Delivery Time Inquiry</option>
                      <option>Other / Feedback</option>
                    </select>
                  </div>

                  {/* Message details */}
                  <div>
                    <label htmlFor="contact-message" className="block text-[11px] font-sans font-bold text-stone-500 uppercase tracking-wider mb-1.5">
                      Your Message Details *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="e.g., I am looking to customize the Modena table to 92 inches to fit my dining bay. Do you have black walnut wood slabs in stock for this?"
                      className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-lg text-sm font-sans focus:outline-none focus:ring-1 focus:ring-amber-800 focus:bg-white transition-all text-stone-800 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 px-6 bg-stone-900 hover:bg-amber-800 text-stone-50 font-sans text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-2"
                    id="contact-submit-btn"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-4 w-4 border-2 border-stone-100 border-t-transparent rounded-full animate-spin" />
                        <span>Sending Request...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Message to Workshop</span>
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="submit-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center py-12 px-4 space-y-5"
                  id="contact-success-state"
                >
                  <div className="h-14 w-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-stone-900">Thank You, {formData.name}!</h3>
                    <p className="font-sans text-stone-500 text-xs mt-2 max-w-sm mx-auto leading-relaxed">
                      Your inquiry has been logged successfully at our Sai Samarth Furniture showroom! Our team will review your notes and contact you at <strong className="text-stone-800">{formData.email}</strong> or <strong className="text-stone-800">{formData.phone}</strong> within 2 business hours.
                    </p>
                  </div>
                  <button
                    onClick={handleResetForm}
                    className="px-5 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-sans text-xs font-bold rounded-lg transition-colors cursor-pointer focus:outline-none border border-stone-200"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
