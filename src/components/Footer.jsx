import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, ArrowRight, Check } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  const socialLinks = [
    {
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
        </svg>
      ),
      href: "https://instagram.com",
      label: "Instagram"
    },
    {
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
        </svg>
      ),
      href: "https://facebook.com",
      label: "Facebook"
    },
    { icon: <span className="font-sans font-bold text-xs tracking-tighter">Pin</span>, href: "https://pinterest.com", label: "Pinterest" },
    { icon: <span className="font-sans font-bold text-xs">X</span>, href: "https://x.com", label: "Twitter" },
  ];

  return (
    <footer className="bg-maroon-dark text-cream border-t border-gold/30">
      {/* Upper Footer: Branding & Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
          {/* Column 1: Brand Info */}
          <div className="md:col-span-4 flex flex-col space-y-4">
            <Link to="/" className="flex items-center space-x-3">
              {/* Logo Image */}
              <img
                src="/images/logo.png"
                alt="Saree Elegance Logo"
                className="w-10 h-10 object-contain mix-blend-multiply border border-gold/30 rounded-full bg-white p-0.5"
              />
              <div className="flex flex-col">
                <span className="text-2xl font-serif font-bold text-gold tracking-wide">Saree Elegance</span>
                <span className="text-[10px] tracking-[0.25em] uppercase font-sans text-cream/70 font-semibold -mt-1">
                  Heritage Boutique
                </span>
              </div>
            </Link>
            <p className="text-cream/80 text-xs sm:text-sm font-sans leading-relaxed max-w-sm">
              Celebrating the richness of Indian craftsmanship since 1998. Handpicking the finest silks, breathable cottons, and bespoke designer bridal drapes directly from authentic artisans across India.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-3 pt-2">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-maroon border border-gold/30 flex items-center justify-center text-cream hover:bg-gold hover:text-maroon transition-all duration-300 shadow-md"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-2 flex flex-col space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-gold font-sans font-bold mb-1">Quick Links</h4>
            <nav className="flex flex-col space-y-2 text-xs sm:text-sm font-sans">
              <Link to="/" className="hover:text-gold transition-colors duration-200">Home</Link>
              <Link to="/collections" className="hover:text-gold transition-colors duration-200">Collections</Link>
              <Link to="/about" className="hover:text-gold transition-colors duration-200">About Us</Link>
              <Link to="/contact" className="hover:text-gold transition-colors duration-200">Contact</Link>
            </nav>
          </div>

          {/* Column 3: Categories */}
          <div className="md:col-span-2 flex flex-col space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-gold font-sans font-bold mb-1">Categories</h4>
            <div className="flex flex-col space-y-2 text-xs sm:text-sm font-sans">
              <Link to="/collections" state={{ category: "Silk" }} className="hover:text-gold transition-colors duration-200">Silk Sarees</Link>
              <Link to="/collections" state={{ category: "Cotton" }} className="hover:text-gold transition-colors duration-200">Cotton Sarees</Link>
              <Link to="/collections" state={{ category: "Designer" }} className="hover:text-gold transition-colors duration-200">Designer Sarees</Link>
              <Link to="/collections" state={{ category: "Bridal" }} className="hover:text-gold transition-colors duration-200">Bridal Sarees</Link>
            </div>
          </div>

          {/* Column 4: Newsletter & Contact */}
          <div className="md:col-span-4 flex flex-col space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-gold font-sans font-bold">Newsletter</h4>
            <p className="text-cream/80 text-xs font-sans leading-relaxed">
              Subscribe to receive updates on new arrivals, traditional weaving stories, and exclusive subscriber discounts.
            </p>
            {/* Form */}
            <form onSubmit={handleSubscribe} className="relative flex">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address"
                className="w-full bg-maroon border border-gold/30 rounded-l-lg px-4 py-2.5 text-xs text-cream focus:outline-none focus:ring-1 focus:ring-gold font-sans"
              />
              <button
                type="submit"
                className="bg-gold hover:bg-gold-light text-maroon font-bold px-4 py-2.5 rounded-r-lg border-t border-r border-b border-gold/30 flex items-center justify-center transition-colors duration-300"
                aria-label="Subscribe"
              >
                {subscribed ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-gold font-sans animate-fade-in">Thank you for subscribing!</p>
            )}

            {/* Micro Contact details */}
            <div className="space-y-2 pt-2 text-xs font-sans text-cream/70">
              <div className="flex items-center space-x-2">
                <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>102 Heritage Arcade, Colaba, Mumbai, India</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>enquiry@sareelegance.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Footer: Copyright */}
      <div className="border-t border-gold/20 bg-maroon-dark/80 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center text-xs font-sans text-cream/50 space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} Saree Elegance. All Rights Reserved.</p>
          <div className="flex space-x-6">
            <span className="hover:text-gold cursor-pointer transition-colors duration-200">Privacy Policy</span>
            <span className="hover:text-gold cursor-pointer transition-colors duration-200">Terms of Service</span>
            <span className="hover:text-gold cursor-pointer transition-colors duration-200">Sitemap</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
