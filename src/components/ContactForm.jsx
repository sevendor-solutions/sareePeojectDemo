import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    let tempErrors = {};
    
    // Name validation
    if (!formData.name.trim()) {
      tempErrors.name = "Name is required.";
    } else if (formData.name.trim().length < 2) {
      tempErrors.name = "Name must be at least 2 characters.";
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      tempErrors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address.";
    }

    // Phone validation (expects a typical 10 digit Indian number)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phone) {
      tempErrors.phone = "Phone number is required.";
    } else if (!phoneRegex.test(formData.phone)) {
      tempErrors.phone = "Please enter a valid 10-digit mobile number.";
    }

    // Message validation
    if (!formData.message.trim()) {
      tempErrors.message = "Message is required.";
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = "Message must be at least 10 characters.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear individual error as user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
    }, 1500);
  };

  return (
    <div className="bg-white rounded-2xl border border-gold/20 shadow-xl p-6 sm:p-10 relative overflow-hidden">
      {/* Top Gold Border Accent */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-maroon via-gold to-maroon" />

      {isSubmitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-10 flex flex-col items-center"
        >
          <CheckCircle2 className="w-16 h-16 text-gold mb-4 stroke-[1.5]" />
          <h3 className="text-2xl font-serif font-bold text-maroon mb-2">Message Sent!</h3>
          <p className="text-slate-600 font-sans text-sm max-w-sm mb-6">
            Thank you for contacting Saree Elegance. Our heritage coordinators will review your enquiry and respond to you within 24 hours.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="px-6 py-2 border border-maroon text-maroon hover:bg-maroon hover:text-white rounded-md font-sans text-xs font-bold uppercase tracking-wider transition-colors duration-300"
          >
            Send Another Message
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="text-center sm:text-left mb-6">
            <h3 className="text-2xl font-serif font-bold text-maroon mb-1">Send an Enquiry</h3>
            <p className="text-slate-500 font-sans text-xs">Fill out the form below, and we will get back to you shortly.</p>
          </div>

          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-xs font-sans font-bold uppercase tracking-widest text-slate-700 mb-2">
              Full Name *
            </label>
            <div className="relative">
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Aditi Rao"
                className={`w-full font-sans text-sm px-4 py-3 bg-cream/35 border rounded-lg focus:outline-none focus:ring-1 focus:ring-maroon focus:border-maroon transition-colors ${
                  errors.name ? "border-red-500 bg-red-50/10" : "border-gold/30"
                }`}
              />
              {errors.name && (
                <div className="flex items-center text-red-500 text-xs mt-1.5 font-sans">
                  <AlertCircle className="w-3.5 h-3.5 mr-1" />
                  <span>{errors.name}</span>
                </div>
              )}
            </div>
          </div>

          {/* Email and Phone Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-xs font-sans font-bold uppercase tracking-widest text-slate-700 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. aditi@example.com"
                className={`w-full font-sans text-sm px-4 py-3 bg-cream/35 border rounded-lg focus:outline-none focus:ring-1 focus:ring-maroon focus:border-maroon transition-colors ${
                  errors.email ? "border-red-500 bg-red-50/10" : "border-gold/30"
                }`}
              />
              {errors.email && (
                <div className="flex items-center text-red-500 text-xs mt-1.5 font-sans">
                  <AlertCircle className="w-3.5 h-3.5 mr-1" />
                  <span>{errors.email}</span>
                </div>
              )}
            </div>

            {/* Phone Field */}
            <div>
              <label htmlFor="phone" className="block text-xs font-sans font-bold uppercase tracking-widest text-slate-700 mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. 9876543210"
                className={`w-full font-sans text-sm px-4 py-3 bg-cream/35 border rounded-lg focus:outline-none focus:ring-1 focus:ring-maroon focus:border-maroon transition-colors ${
                  errors.phone ? "border-red-500 bg-red-50/10" : "border-gold/30"
                }`}
              />
              {errors.phone && (
                <div className="flex items-center text-red-500 text-xs mt-1.5 font-sans">
                  <AlertCircle className="w-3.5 h-3.5 mr-1" />
                  <span>{errors.phone}</span>
                </div>
              )}
            </div>
          </div>

          {/* Message Field */}
          <div>
            <label htmlFor="message" className="block text-xs font-sans font-bold uppercase tracking-widest text-slate-700 mb-2">
              Your Message *
            </label>
            <textarea
              id="message"
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              placeholder="Describe the sarees you are looking for or any general enquiries..."
              className={`w-full font-sans text-sm px-4 py-3 bg-cream/35 border rounded-lg focus:outline-none focus:ring-1 focus:ring-maroon focus:border-maroon transition-colors resize-none ${
                errors.message ? "border-red-500 bg-red-50/10" : "border-gold/30"
              }`}
            />
            {errors.message && (
              <div className="flex items-center text-red-500 text-xs mt-1.5 font-sans">
                <AlertCircle className="w-3.5 h-3.5 mr-1" />
                <span>{errors.message}</span>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex justify-center items-center px-6 py-3.5 border border-transparent text-sm font-sans font-semibold rounded-lg text-white bg-maroon hover:bg-maroon-light shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-maroon transition-all duration-300 disabled:opacity-75 disabled:cursor-not-allowed group"
          >
            {isSubmitting ? (
              <span>Sending...</span>
            ) : (
              <>
                <span>Submit Inquiry</span>
                <Send className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
