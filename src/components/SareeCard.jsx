import React, { useState } from "react";
import { Heart, Star, Eye } from "lucide-react";
import { motion } from "framer-motion";

export default function SareeCard({ saree, onViewDetails }) {
  const [isFavorite, setIsFavorite] = useState(false);

  // Format price to Indian Rupees style (e.g. ₹18,500)
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="group bg-white rounded-xl shadow-sm hover:shadow-xl border border-gold/10 overflow-hidden flex flex-col h-full relative transition-all duration-300"
    >
      {/* Category Tag */}
      <div className="absolute top-3 left-3 z-10">
        <span className="bg-maroon/90 text-cream text-[10px] font-sans font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-gold/20 shadow-sm">
          {saree.category}
        </span>
      </div>

      {/* Favorite Heart Button */}
      <div className="absolute top-3 right-3 z-10">
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          whileTap={{ scale: 0.8 }}
          className="bg-white/90 hover:bg-white text-slate-400 hover:text-maroon p-1.5 rounded-full shadow-md backdrop-blur-sm border border-gold/10 transition-colors duration-200"
          aria-label="Add to favorites"
        >
          <Heart
            className={`w-4 h-4 transition-colors duration-200 ${
              isFavorite ? "fill-maroon text-maroon" : ""
            }`}
          />
        </motion.button>
      </div>

      {/* Image Container */}
      <div className="relative pt-[125%] overflow-hidden bg-cream-dark">
        <img
          src={saree.image}
          alt={saree.name}
          className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        {/* Quick View Cover on Hover */}
        <div className="absolute inset-0 bg-maroon/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={() => onViewDetails(saree)}
            className="flex items-center space-x-2 bg-cream text-maroon hover:bg-maroon hover:text-white px-4 py-2 rounded-md font-sans text-xs font-semibold tracking-wider uppercase shadow-lg border border-gold/30 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0"
          >
            <Eye className="w-4 h-4" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Saree Info */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Rating and Fabric */}
        <div className="flex justify-between items-center mb-2">
          <span className="text-[11px] font-sans font-medium text-slate-500 uppercase tracking-wide truncate max-w-[70%]">
            {saree.fabric}
          </span>
          <div className="flex items-center space-x-1">
            <Star className="w-3.5 h-3.5 fill-gold text-gold" />
            <span className="text-xs font-sans font-semibold text-slate-700">{saree.rating.toFixed(1)}</span>
          </div>
        </div>

        {/* Title */}
        <h3
          onClick={() => onViewDetails(saree)}
          className="text-base font-serif font-bold text-slate-900 group-hover:text-maroon transition-colors duration-300 mb-2 cursor-pointer line-clamp-1"
        >
          {saree.name}
        </h3>

        {/* Short Description */}
        <p className="text-xs text-slate-500 font-sans line-clamp-2 mb-4 leading-relaxed flex-grow">
          {saree.description}
        </p>

        {/* Price and CTA */}
        <div className="flex justify-between items-center mt-auto pt-4 border-t border-gold/10">
          <div className="flex flex-col">
            <span className="text-[10px] font-sans uppercase tracking-widest text-slate-400">Price</span>
            <span className="text-lg font-sans font-bold text-maroon">{formatPrice(saree.price)}</span>
          </div>
          <button
            onClick={() => onViewDetails(saree)}
            className="px-3.5 py-1.5 border border-gold hover:border-maroon bg-cream hover:bg-maroon text-maroon hover:text-white text-xs font-sans font-semibold rounded-md tracking-wider uppercase transition-all duration-300"
          >
            Details
          </button>
        </div>
      </div>
    </motion.div>
  );
}
