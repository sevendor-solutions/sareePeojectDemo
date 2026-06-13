import React, { useState } from "react";
import { X, Star, ShoppingCart, MessageSquare, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function SareeDetailsModal({ saree, onClose }) {
  const [isAdded, setIsAdded] = useState(false);
  const [enquirySent, setEnquirySent] = useState(false);

  if (!saree) return null;

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = () => {
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  // WhatsApp Enquiry Link Generator
  const getWhatsAppLink = () => {
    const text = encodeURIComponent(
      `Hello Saree Elegance! I'm interested in purchasing the "${saree.name}" (${saree.category} Saree, Fabric: ${saree.fabric}, Price: ${formatPrice(saree.price)}). Is it currently available?`
    );
    return `https://wa.me/919876543210?text=${text}`;
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Box */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 25 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 25 }}
          transition={{ type: "spring", damping: 25, stiffness: 250 }}
          className="bg-cream-light rounded-2xl shadow-2xl border border-gold/30 max-w-4xl w-full overflow-hidden z-10 relative flex flex-col md:flex-row"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 bg-white hover:bg-maroon hover:text-white text-slate-700 p-1.5 rounded-full shadow-md border border-gold/20 transition-all duration-200"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Column: Image */}
          <div className="md:w-1/2 relative bg-cream-dark min-h-[300px] md:min-h-[500px]">
            <img
              src={saree.image}
              alt={saree.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Gradient bottom accent */}
            <div className="absolute inset-0 bg-gradient-to-t from-maroon/10 to-transparent pointer-events-none" />
          </div>

          {/* Right Column: Information */}
          <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[90vh] md:max-h-[550px]">
            <div>
              {/* Category & Rating */}
              <div className="flex justify-between items-center mb-3 mt-4 md:mt-0">
                <span className="bg-maroon text-cream text-[10px] font-sans font-bold uppercase tracking-widest px-2.5 py-1 rounded">
                  {saree.category}
                </span>
                <div className="flex items-center space-x-1.5 bg-white px-2 py-0.5 rounded border border-gold/20">
                  <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                  <span className="text-xs font-sans font-bold text-slate-700">{saree.rating.toFixed(1)}</span>
                </div>
              </div>

              {/* Title */}
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-maroon mb-2">
                {saree.name}
              </h2>

              {/* Price */}
              <p className="text-2xl font-sans font-extrabold text-maroon-dark mb-4">
                {formatPrice(saree.price)}
              </p>

              {/* Description */}
              <p className="text-slate-600 text-sm font-sans mb-6 leading-relaxed">
                {saree.description}
              </p>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-4 bg-white/70 backdrop-blur-sm border border-gold/10 p-4 rounded-xl mb-6">
                <div>
                  <span className="text-[10px] uppercase font-sans text-slate-400 block tracking-wider">Fabric</span>
                  <span className="text-xs font-sans font-semibold text-slate-800">{saree.fabric}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-sans text-slate-400 block tracking-wider">Color</span>
                  <span className="text-xs font-sans font-semibold text-slate-800">{saree.color}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-sans text-slate-400 block tracking-wider">Length</span>
                  <span className="text-xs font-sans font-semibold text-slate-800">{saree.length}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-sans text-slate-400 block tracking-wider">Wash Care</span>
                  <span className="text-xs font-sans font-semibold text-slate-800">{saree.washCare}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gold/10">
              <button
                onClick={handleAddToCart}
                className="flex-1 inline-flex justify-center items-center px-6 py-3 border border-transparent text-xs font-sans font-bold uppercase tracking-wider rounded-md text-white bg-maroon hover:bg-maroon-light shadow-md transition-colors duration-200"
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    <span>Add to Bag</span>
                  </>
                )}
              </button>
              
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setEnquirySent(true)}
                className="flex-1 inline-flex justify-center items-center px-6 py-3 border border-maroon text-xs font-sans font-bold uppercase tracking-wider rounded-md text-maroon hover:bg-maroon/5 shadow-sm transition-colors duration-200"
              >
                <MessageSquare className="w-4 h-4 mr-2 text-gold-dark" />
                <span>Enquire WhatsApp</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
