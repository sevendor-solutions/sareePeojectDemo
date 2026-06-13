import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingBag, Heart, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Detect scroll to apply solid background / shadow effects
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Collections", path: "/collections" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-cream/90 backdrop-blur-md shadow-md py-3 border-b border-gold/20"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            {/* Logo Image */}
            <img
              src="/images/logo.png"
              alt="Saree Elegance Logo"
              className="w-9 h-9 sm:w-10 sm:h-10 object-contain mix-blend-multiply border border-gold/20 rounded-full bg-white p-0.5 group-hover:scale-105 transition-transform duration-300"
            />
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-serif font-bold text-maroon tracking-wide transition-colors duration-300 group-hover:text-maroon-light">
                Saree Elegance
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.25em] uppercase font-sans text-gold font-semibold -mt-1 group-hover:text-gold-light transition-colors duration-300">
                Heritage Boutique
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="relative py-2 font-sans text-sm font-medium tracking-wider uppercase transition-colors duration-300"
                style={{ color: isActive(link.path) ? "var(--color-maroon)" : "var(--color-slate-800)" }}
              >
                <span className={`hover:text-maroon ${isActive(link.path) ? "text-maroon font-semibold" : "text-slate-700"}`}>
                  {link.name}
                </span>
                {isActive(link.path) && (
                  <motion.div
                    layoutId="activeNavBorder"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {!isActive(link.path) && (
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-maroon-light transition-all duration-300 group-hover:w-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Quick Contact & Action Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <a
              href="tel:+919876543210"
              className="flex items-center text-xs font-sans font-medium text-slate-700 hover:text-maroon transition-colors duration-300"
            >
              <Phone className="w-4 h-4 text-gold mr-1" />
              <span>+91 98765 43210</span>
            </a>
            <div className="flex items-center space-x-4">
              <button className="text-slate-700 hover:text-maroon transition-colors relative" aria-label="Favorites">
                <Heart className="w-5 h-5" />
                <span className="absolute -top-1.5 -right-1.5 bg-maroon text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  2
                </span>
              </button>
              <Link to="/collections" className="text-slate-700 hover:text-maroon transition-colors relative" aria-label="Cart">
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-1.5 -right-1.5 bg-gold text-maroon-dark text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  0
                </span>
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <button className="text-slate-700 hover:text-maroon relative" aria-label="Cart">
              <ShoppingBag className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-maroon focus:outline-none p-1"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu (Framer Motion) */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-40 md:hidden"
            />

            {/* Slide-out Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-80 max-w-full bg-cream-light border-l border-gold/30 z-50 p-6 flex flex-col justify-between shadow-2xl md:hidden"
            >
              <div>
                <div className="flex justify-between items-center mb-8">
                <div className="flex items-center space-x-3">
                  <img
                    src="/images/logo.png"
                    alt="Saree Elegance Logo"
                    className="w-10 h-10 object-contain mix-blend-multiply border border-gold/20 rounded-full bg-white p-0.5"
                  />
                  <div className="flex flex-col">
                    <span className="text-xl font-serif font-bold text-maroon">Saree Elegance</span>
                    <span className="text-[10px] tracking-widest uppercase font-sans text-gold">Heritage Boutique</span>
                  </div>
                </div>
                  <button onClick={() => setIsOpen(false)} className="text-maroon focus:outline-none p-1">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <nav className="flex flex-col space-y-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      to={link.path}
                      className={`text-lg font-sans py-2 border-b border-gold/10 transition-colors duration-200 ${
                        isActive(link.path)
                          ? "text-maroon font-semibold pl-2 border-l-4 border-l-gold"
                          : "text-slate-700 hover:text-maroon"
                      }`}
                    >
                      {link.name}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="border-t border-gold/20 pt-6">
                <a
                  href="tel:+919876543210"
                  className="flex items-center text-sm font-sans font-medium text-slate-700 hover:text-maroon mb-4"
                >
                  <Phone className="w-4 h-4 text-gold mr-2" />
                  <span>+91 98765 43210</span>
                </a>
                <div className="flex space-x-6 justify-center text-xs text-slate-500 font-sans">
                  <span>© {new Date().getFullYear()} Saree Elegance</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
