import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function TestimonialSection() {
  const testimonials = [
    {
      id: 1,
      name: "Ananya Sharma",
      location: "Mumbai",
      role: "Bridal Customer",
      rating: 5,
      comment: "The Banarasi saree I ordered for my wedding reception was breathtaking. The golden zari work is authentic and extremely fine. The customer service team even assisted me in selecting a matching silk blouse piece!",
    },
    {
      id: 2,
      name: "Priya Nair",
      location: "Chennai",
      role: "Daily Wear Customer",
      rating: 5,
      comment: "I'm absolutely in love with the Mulmul cotton saree. It is as light as air, perfect for Chennai's humid weather, and the hand block print details look incredibly elegant and classy.",
    },
    {
      id: 3,
      name: "Riddhi Patel",
      location: "Ahmedabad",
      role: "Occasion Wear Customer",
      rating: 5,
      comment: "Saree Elegance has become my go-to boutique for festive drapes. The sequins work on the cocktail georgette saree is so clean, neat, and comfortable to carry. Received countless compliments!",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  // Auto scroll testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  // Slide animation settings
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeInOut" },
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: { duration: 0.5, ease: "easeInOut" },
    }),
  };

  return (
    <section className="py-20 bg-cream relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gold/10 pointer-events-none hidden lg:block">
        <Quote className="w-48 h-48 rotate-180" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-gold">Reviews</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-maroon mt-2 mb-4">Voice of Saree Elegance</h2>
          <div className="w-24 h-0.5 bg-gold mx-auto" />
        </div>

        {/* Carousel Window */}
        <div className="relative min-h-[300px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="bg-white/80 backdrop-blur-md border border-gold/20 shadow-xl rounded-2xl p-8 sm:p-12 text-center max-w-2xl w-full flex flex-col justify-between items-center"
            >
              {/* Rating */}
              <div className="flex justify-center space-x-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>

              {/* Text */}
              <p className="text-slate-700 italic font-sans text-sm sm:text-base leading-relaxed mb-6">
                "{testimonials[currentIndex].comment}"
              </p>

              {/* Author Info */}
              <div>
                <h4 className="text-base font-serif font-bold text-maroon">
                  {testimonials[currentIndex].name}
                </h4>
                <p className="text-xs font-sans text-slate-500 uppercase tracking-widest mt-1">
                  {testimonials[currentIndex].location} — {testimonials[currentIndex].role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            className="absolute left-0 sm:-left-12 lg:-left-20 top-1/2 -translate-y-1/2 bg-white hover:bg-maroon hover:text-white text-maroon p-2.5 rounded-full shadow-lg border border-gold/30 transition-all duration-300 focus:outline-none"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <button
            onClick={handleNext}
            className="absolute right-0 sm:-right-12 lg:-right-20 top-1/2 -translate-y-1/2 bg-white hover:bg-maroon hover:text-white text-maroon p-2.5 rounded-full shadow-lg border border-gold/30 transition-all duration-300 focus:outline-none"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center space-x-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? "w-6 bg-maroon" : "w-2 bg-gold/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
