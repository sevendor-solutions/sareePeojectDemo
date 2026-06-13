import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Search, SlidersHorizontal, RefreshCw, Grid3X3, Eye } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SareeCard from "../components/SareeCard";
import SareeDetailsModal from "../components/SareeDetailsModal";
import sareesData from "../data/sarees.json";

export default function Collections() {
  const location = useLocation();
  
  // States
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [filteredSarees, setFilteredSarees] = useState(sareesData);
  const [selectedSaree, setSelectedSaree] = useState(null);

  // Check if navigate passed category state from Home Page
  useEffect(() => {
    if (location.state && location.state.category) {
      setSelectedCategory(location.state.category);
      // Clear navigation state to prevent getting locked in this filter on browser refresh
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  // Run filter and sort logic on state change
  useEffect(() => {
    let result = [...sareesData];

    // 1. Filter by Category
    if (selectedCategory !== "All") {
      result = result.filter(
        (saree) => saree.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // 2. Filter by Search Query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (saree) =>
          saree.name.toLowerCase().includes(query) ||
          saree.description.toLowerCase().includes(query) ||
          saree.fabric.toLowerCase().includes(query) ||
          saree.color.toLowerCase().includes(query)
      );
    }

    // 3. Sort Results
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating-desc") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "alpha-asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    setFilteredSarees(result);
  }, [selectedCategory, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
    setSortBy("featured");
  };

  const categories = ["All", "Silk", "Cotton", "Designer", "Bridal"];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-transition pt-24 min-h-screen bg-cream-light"
    >
      {/* Page Header */}
      <div className="bg-cream border-b border-gold/20 py-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#800020_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-maroon mb-2">Our Couture Catalog</h1>
          <p className="text-slate-600 text-xs sm:text-sm font-sans tracking-wide max-w-lg mx-auto leading-relaxed">
            Browse through our finest handlooms and designer sarees, curated to elevate your grace on every special occasion.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filters and Search Strip */}
        <div className="bg-white rounded-xl border border-gold/20 shadow-md p-6 mb-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          
          {/* Category Filter Buttons */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs font-sans font-bold uppercase tracking-widest text-slate-400 mr-2 flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filter:</span>
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-sans font-bold uppercase tracking-wider rounded-md transition-all duration-300 border ${
                  selectedCategory === cat
                    ? "bg-maroon text-white border-maroon shadow-md"
                    : "bg-cream text-maroon border-gold hover:bg-maroon hover:text-white"
                }`}
              >
                {cat === "All" ? "All Sarees" : `${cat}s`}
              </button>
            ))}
          </div>

          {/* Search Input and Sort Select */}
          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center w-full lg:w-auto">
            {/* Search Input */}
            <div className="relative flex-grow sm:w-64">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, fabric, color..."
                className="w-full pl-10 pr-4 py-2 border border-gold/30 rounded-lg text-xs sm:text-sm font-sans bg-cream/20 focus:outline-none focus:ring-1 focus:ring-maroon focus:border-maroon focus:bg-white transition-all"
              />
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            </div>

            {/* Sort Dropdown */}
            <div className="relative shrink-0">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full sm:w-auto pl-4 pr-10 py-2 border border-gold/30 rounded-lg text-xs sm:text-sm font-sans font-medium text-slate-700 bg-cream/20 focus:outline-none focus:ring-1 focus:ring-maroon focus:border-maroon focus:bg-white appearance-none cursor-pointer"
              >
                <option value="featured">Sort by: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Customer Rating</option>
                <option value="alpha-asc">Name: A to Z</option>
              </select>
              {/* Custom Arrow */}
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 text-xs">
                ▼
              </div>
            </div>
          </div>
        </div>

        {/* Catalog Results Header */}
        <div className="flex justify-between items-center mb-6 px-1">
          <div className="flex items-center space-x-2 text-slate-600 font-sans text-xs sm:text-sm">
            <Grid3X3 className="w-4 h-4 text-gold-dark" />
            <span>Showing <strong className="text-maroon font-bold">{filteredSarees.length}</strong> items</span>
          </div>
          {(selectedCategory !== "All" || searchQuery || sortBy !== "featured") && (
            <button
              onClick={resetFilters}
              className="flex items-center text-xs font-sans font-bold text-maroon hover:underline tracking-wide"
            >
              <RefreshCw className="w-3.5 h-3.5 mr-1" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Sarees Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredSarees.map((saree) => (
              <SareeCard
                key={saree.id}
                saree={saree}
                onViewDetails={(item) => setSelectedSaree(item)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredSarees.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20 bg-white border border-gold/10 rounded-2xl shadow-sm max-w-md mx-auto mt-10"
          >
            <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-serif font-bold text-maroon mb-2">No Sarees Found</h3>
            <p className="text-slate-500 font-sans text-xs max-w-xs mx-auto mb-6">
              We couldn't find any sarees matching your search criteria. Try modifying your search query or reset your filter.
            </p>
            <button
              onClick={resetFilters}
              className="px-6 py-2.5 bg-maroon hover:bg-maroon-light text-white font-sans text-xs font-bold uppercase tracking-wider rounded-md shadow transition-colors"
            >
              View All Sarees
            </button>
          </motion.div>
        )}
      </div>

      {/* Details Modal */}
      {selectedSaree && (
        <SareeDetailsModal
          saree={selectedSaree}
          onClose={() => setSelectedSaree(null)}
        />
      )}
    </motion.div>
  );
}
