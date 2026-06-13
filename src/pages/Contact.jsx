import React from "react";
import { MapPin, Phone, Mail, Clock, Compass, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import ContactForm from "../components/ContactForm";

export default function Contact() {
  const storeInfo = [
    {
      icon: <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />,
      title: "Our Boutique Address",
      details: ["102 Heritage Arcade", "Colaba Causeway, Colaba", "Mumbai, Maharashtra 400005, India"],
    },
    {
      icon: <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />,
      title: "Call / WhatsApp Us",
      details: ["Customer Care: +91 98765 43210", "Bespoke Enquiries: +91 98765 43211"],
    },
    {
      icon: <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />,
      title: "Write to Our Coordinators",
      details: ["Sales: enquiry@sareelegance.com", "Support: help@sareelegance.com"],
    },
    {
      icon: <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />,
      title: "Boutique Timings",
      details: ["Mon - Sat: 10:00 AM - 8:00 PM IST", "Sunday: 11:00 AM - 5:00 PM IST"],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-transition pt-24 bg-cream-light"
    >
      {/* Page Header */}
      <div className="bg-cream border-b border-gold/20 py-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#800020_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-maroon mb-2">Visit Our Boutique</h1>
          <p className="text-slate-600 text-xs sm:text-sm font-sans tracking-wide max-w-lg mx-auto leading-relaxed">
            Experience our rich fabrics in person. Get personalized styling sessions and bespoke blouse tailoring details.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-gold/20 shadow-md p-6 sm:p-8">
              <h2 className="text-2xl font-serif font-bold text-maroon mb-6">Contact Information</h2>
              
              <div className="space-y-6">
                {storeInfo.map((info, idx) => (
                  <div key={idx} className="flex space-x-4">
                    <div className="w-9 h-9 rounded-full bg-cream border border-gold/20 flex items-center justify-center shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-sans font-bold text-maroon uppercase tracking-wide">
                        {info.title}
                      </h4>
                      {info.details.map((detail, dIdx) => (
                        <p key={dIdx} className="text-slate-600 font-sans text-xs sm:text-sm mt-1 leading-relaxed">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Premium Maps Mockup (Responsive & Vector Styled) */}
            <div className="bg-white rounded-2xl border border-gold/20 shadow-md overflow-hidden relative group">
              <div className="p-4 bg-cream border-b border-gold/20 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <Compass className="w-4 h-4 text-maroon animate-spin-slow" />
                  <span className="text-xs font-sans font-bold text-maroon uppercase tracking-wider">Store Location Map</span>
                </div>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-sans font-bold text-gold-dark hover:underline flex items-center gap-1"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Styled Mock Map Frame */}
              <div className="h-64 bg-cream-dark relative flex items-center justify-center p-6 text-center select-none overflow-hidden">
                {/* Abstract grid lines representing streets */}
                <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#800020_1px,transparent_1px),linear-gradient(to_bottom,#800020_1px,transparent_1px)] bg-[size:40px_40px] -z-10" />
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#D4AF37_4px,transparent_4px)] bg-[size:24px_24px] -z-10" />
                
                {/* Diagonal roads */}
                <div className="absolute h-1 w-full bg-slate-300 transform rotate-12 top-1/3 left-0" />
                <div className="absolute h-1 w-full bg-slate-300 transform -rotate-45 bottom-1/4 left-0" />
                <div className="absolute w-2 h-full bg-slate-300 transform rotate-90 left-1/3 top-0" />
                
                {/* Sea/Bay representation (since it is Colaba, Mumbai) */}
                <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-blue-100 rounded-tl-full border-l-2 border-t-2 border-blue-200 flex items-center justify-center">
                  <span className="text-[10px] text-blue-500 font-serif italic font-bold opacity-60">Arabian Sea</span>
                </div>

                {/* Map Marker Pin Pinpoint */}
                <motion.div
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, repeat: Infinity, repeatType: "reverse", duration: 1 }}
                  className="absolute top-[40%] left-[38%] z-10 flex flex-col items-center cursor-pointer"
                >
                  <MapPin className="w-8 h-8 text-maroon fill-gold-light" />
                  <div className="bg-maroon text-white text-[9px] font-sans font-bold py-1 px-2.5 rounded shadow-lg border border-gold/30 mt-1 shrink-0 whitespace-nowrap">
                    Saree Elegance
                  </div>
                </motion.div>

                {/* Map Interface Overlay Controls */}
                <div className="absolute bottom-3 left-3 bg-white/90 shadow rounded border border-gold/10 px-2 py-1 flex items-center text-[10px] font-sans font-bold text-slate-500 gap-1.5 backdrop-blur-sm">
                  <span>Colaba, Mumbai</span>
                </div>
                
                <div className="absolute bottom-3 right-3 bg-white/90 shadow rounded border border-gold/10 flex flex-col backdrop-blur-sm">
                  <button className="px-2 py-1 border-b border-gold/10 text-xs font-bold text-slate-600 hover:bg-cream">+</button>
                  <button className="px-2 py-1 text-xs font-bold text-slate-600 hover:bg-cream">-</button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

        </div>
      </div>
    </motion.div>
  );
}
