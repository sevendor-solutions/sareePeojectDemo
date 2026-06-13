import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Mail, ShieldCheck, Award, Truck } from "lucide-react";
import { motion } from "framer-motion";
import HeroSection from "../components/HeroSection";
import CategorySection from "../components/CategorySection";
import SareeCard from "../components/SareeCard";
import SareeDetailsModal from "../components/SareeDetailsModal";
import TestimonialSection from "../components/TestimonialSection";
import sareesData from "../data/sarees.json";

export default function Home() {
  const [selectedSaree, setSelectedSaree] = useState(null);

  // We show the first 4 sarees as "Featured"
  const featuredSarees = sareesData.slice(0, 4);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-transition"
    >
      {/* 1. Hero Banner */}
      <HeroSection />

      {/* 2. Brand Value Highlights */}
      <section className="bg-white py-10 border-y border-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {/* Feature 1 */}
            <div className="flex flex-col items-center p-4">
              <Award className="w-8 h-8 text-gold mb-3 stroke-[1.5]" />
              <h3 className="font-serif font-bold text-maroon text-base mb-1">Artisan Direct</h3>
              <p className="text-slate-500 font-sans text-xs max-w-xs">
                Sourced directly from authentic weaver cooperatives across Kanchipuram, Banaras, and Gujarat.
              </p>
            </div>
            {/* Feature 2 */}
            <div className="flex flex-col items-center p-4 border-y sm:border-y-0 sm:border-x border-gold/20">
              <ShieldCheck className="w-8 h-8 text-gold mb-3 stroke-[1.5]" />
              <h3 className="font-serif font-bold text-maroon text-base mb-1">Pure Silk Mark</h3>
              <p className="text-slate-500 font-sans text-xs max-w-xs">
                100% authentic materials carrying Silk Mark certifications to guarantee heritage fabrics.
              </p>
            </div>
            {/* Feature 3 */}
            <div className="flex flex-col items-center p-4">
              <Truck className="w-8 h-8 text-gold mb-3 stroke-[1.5]" />
              <h3 className="font-serif font-bold text-maroon text-base mb-1">Global Shipping</h3>
              <p className="text-slate-500 font-sans text-xs max-w-xs">
                We safely package and ship our heritage drapes to ethnic fashion lovers all around the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Categories Showcase */}
      <CategorySection />

      {/* 4. Featured Products Grid */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="flex items-center justify-center text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-gold gap-1">
              <Sparkles className="w-4 h-4 fill-gold" />
              <span>Trending Now</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-maroon mt-2 mb-4">Our Featured Masterpieces</h2>
            <div className="w-24 h-0.5 bg-gold mx-auto mb-4" />
            <p className="text-slate-600 text-xs sm:text-sm font-sans">
              Hand-selected weaves that capture the essence of luxury, embroidery, and contemporary drapes.
            </p>
          </div>

          {/* Cards Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {featuredSarees.map((saree) => (
              <SareeCard
                key={saree.id}
                saree={saree}
                onViewDetails={(item) => setSelectedSaree(item)}
              />
            ))}
          </motion.div>

          {/* View All CTA */}
          <div className="text-center mt-12">
            <Link
              to="/collections"
              className="inline-flex items-center justify-center px-8 py-3.5 border border-maroon text-sm font-sans font-bold uppercase tracking-wider rounded-md text-maroon hover:bg-maroon hover:text-white transition-all duration-300 shadow-md group"
            >
              <span>Explore Entire Collection</span>
              <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Customer Testimonials */}
      <TestimonialSection />

      {/* 6. Mid-Page Newsletter Spotlight */}
      <section className="bg-maroon py-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-[radial-gradient(#FFF8E7_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center text-white">
          <Mail className="w-12 h-12 text-gold mx-auto mb-4 stroke-[1.5]" />
          <h2 className="text-3xl font-serif font-bold mb-3">Join the Elegance Club</h2>
          <p className="text-cream/80 text-sm font-sans max-w-md mx-auto mb-8 leading-relaxed">
            Sign up for email notifications to receive early access to seasonal bridal launches, artisan weaver stories, and exclusive styling recommendations.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="w-full bg-white/10 border border-gold/30 rounded-lg px-4 py-3 text-sm text-cream focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white/20 font-sans"
            />
            <button
              onClick={() => alert("Thank you for subscribing to Saree Elegance!")}
              className="w-full sm:w-auto px-8 py-3 bg-gold hover:bg-gold-light text-maroon font-bold font-sans text-xs uppercase tracking-wider rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 shrink-0"
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>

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
