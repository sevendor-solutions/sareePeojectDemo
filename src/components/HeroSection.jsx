import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 20 },
    },
  };

  const imageVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 1.2, ease: "easeOut" },
    },
  };

  return (
    <section className="relative overflow-hidden bg-cream pt-24 pb-16 lg:pt-32 lg:pb-24">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-maroon/5 rounded-full filter blur-3xl -z-10" />
      <div className="absolute -bottom-20 left-0 w-96 h-96 bg-gold/5 rounded-full filter blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-5 text-center lg:text-left flex flex-col justify-center"
          >
            <motion.span
              variants={itemVariants}
              className="text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-gold mb-3 block"
            >
              Exquisite Handwoven Couture
            </motion.span>
            
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-maroon leading-tight mb-6"
            >
              Embody the Elegance of <span className="text-gold italic font-normal">Heritage</span>
            </motion.h1>
            
            <motion.p
              variants={itemVariants}
              className="text-slate-600 text-sm sm:text-base font-sans leading-relaxed mb-8 max-w-md mx-auto lg:mx-0"
            >
              Discover our signature collection of handloom sarees. From royal Kanjeevarams to contemporary designer masterpieces, each drape tells a story of pure craftsmanship and timeless beauty.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to="/collections"
                className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-sm font-sans font-semibold rounded-md shadow-lg text-white bg-maroon hover:bg-maroon-light transition-all duration-300 transform hover:-translate-y-0.5 group"
              >
                <span>View Collection</span>
                <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center px-8 py-3.5 border border-maroon text-sm font-sans font-semibold rounded-md text-maroon hover:bg-maroon/5 transition-all duration-300"
              >
                Our Brand Story
              </Link>
            </motion.div>

            {/* Micro Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-gold/30 text-center lg:text-left"
            >
              <div>
                <p className="text-xl sm:text-2xl font-serif font-bold text-maroon">100%</p>
                <p className="text-[10px] sm:text-xs font-sans text-slate-500 uppercase tracking-wider">Handloom Silk</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-serif font-bold text-maroon">150+</p>
                <p className="text-[10px] sm:text-xs font-sans text-slate-500 uppercase tracking-wider">Unique Styles</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-serif font-bold text-maroon">5000+</p>
                <p className="text-[10px] sm:text-xs font-sans text-slate-500 uppercase tracking-wider">Happy Brides</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Image Column */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={imageVariants}
            className="lg:col-span-7 flex justify-center items-center relative"
          >
            {/* Elegant Background Frame */}
            <div className="absolute -inset-2 border border-gold/30 rounded-lg transform translate-x-3 translate-y-3 -z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-maroon/20 to-transparent z-10 rounded-lg pointer-events-none" />

            {/* Main Image */}
            <div className="relative rounded-lg overflow-hidden shadow-2xl border-4 border-white max-h-[500px] w-full">
              <img
                src="/images/hero_banner.png"
                alt="Premium Handloom Saree Collection"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                loading="eager"
              />
            </div>
            
            {/* Floating Luxury Tag */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, type: "spring" }}
              className="absolute -bottom-6 -left-6 bg-cream border border-gold shadow-xl p-4 rounded-md hidden sm:block max-w-[200px] z-20"
            >
              <p className="text-[10px] uppercase font-sans text-gold font-bold tracking-widest mb-1">Bridal Special</p>
              <p className="text-xs font-serif font-semibold text-slate-800">Gold border embellishments & bespoke customization available</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
