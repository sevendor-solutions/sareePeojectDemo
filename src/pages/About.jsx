import React from "react";
import { Link } from "react-router-dom";
import { Compass, Eye, HeartHandshake, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const values = [
    {
      icon: <Compass className="w-8 h-8 text-gold mb-3 stroke-[1.5]" />,
      title: "Our Mission",
      description: "To preserve and promote India's rich handloom heritage by providing standard markets and fair compensation for traditional artisans and weavers.",
    },
    {
      icon: <Eye className="w-8 h-8 text-gold mb-3 stroke-[1.5]" />,
      title: "Our Vision",
      description: "To become the global destination for authentic Indian ethnic wear, blending timeless heritage weaves with contemporary designer silhouettes.",
    },
    {
      icon: <HeartHandshake className="w-8 h-8 text-gold mb-3 stroke-[1.5]" />,
      title: "Our Values",
      description: "Transparency, artisan empowerment, organic materials, and uncompromised quality. We stand against cheap powerloom replicas.",
    },
  ];

  const galleryItems = [
    {
      image: "/images/silk_category.png",
      title: "Banarasi Silk Brocade",
      caption: "Intricate golden zari patterns woven on premium mulberry silk threads.",
    },
    {
      image: "/images/cotton_category.png",
      title: "Traditional Block Print",
      caption: "Eco-friendly natural dyes stamped by hand on soft linen cotton.",
    },
    {
      image: "/images/designer_category.png",
      title: "Contemporary Couture",
      caption: "Sequence and hand-embroidery detailing for modern celebration wear.",
    },
    {
      image: "/images/bridal_category.png",
      title: "Royal Zardosi Bridal",
      caption: "Luxurious velvet overlays embellished with gold sequence and crystals.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
  };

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
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-maroon mb-2">Our Heritage Story</h1>
          <p className="text-slate-600 text-xs sm:text-sm font-sans tracking-wide max-w-lg mx-auto leading-relaxed">
            Preserving the golden thread of Indian craftsmanship, connecting traditional weaver communities to global fashion.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Brand Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          {/* Text */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <span className="text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-gold mb-2">Since 1998</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-maroon mb-6">Saree Elegance — Where Tradition Drapes in Grace</h2>
            <div className="w-20 h-0.5 bg-gold mb-6" />
            
            <div className="space-y-4 text-slate-600 font-sans text-xs sm:text-sm leading-relaxed">
              <p>
                Saree Elegance was founded in Mumbai over two decades ago with a singular, clear passion: to bring the unmatched beauty of authentic Indian handlooms directly to fashion connoisseurs. What started as a small select boutique has blossomed into a global heritage house.
              </p>
              <p>
                Our team travels across ancient weaving hubs—from the narrow lanes of Varanasi (Banaras) and the handloom clusters of Kanchipuram, to the vibrant dye workshops of Gujarat—collaborating with artisan cooperatives. We verify every thread, ensuring our customers receive only genuine, certified products.
              </p>
              <p>
                Every single saree at Saree Elegance is an individual piece of art. The creation process can take anywhere from a few days for lightweight cottons, to over six months of painstaking hand-weaving for heavily decorated bridal silk sarees.
              </p>
            </div>
          </div>

          {/* Side Image Frame */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <div className="absolute -inset-2 border border-gold/30 rounded-lg transform -translate-x-3 -translate-y-3 -z-10" />
            <div className="relative rounded-lg overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="/images/hero_banner.png"
                alt="Artisan Weaving Close-up"
                className="w-full h-auto object-cover max-h-[350px]"
              />
              <div className="absolute inset-0 bg-maroon/10" />
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
        >
          {values.map((val) => (
            <motion.div
              key={val.title}
              variants={itemVariants}
              className="bg-white rounded-xl border border-gold/20 p-8 shadow-md hover:shadow-lg transition-shadow duration-300 text-center flex flex-col items-center"
            >
              {val.icon}
              <h3 className="text-xl font-serif font-bold text-maroon mb-3">{val.title}</h3>
              <p className="text-slate-600 font-sans text-xs sm:text-sm leading-relaxed">
                {val.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Weaving Textile Gallery */}
        <div className="mb-10">
          <div className="text-center mb-12">
            <span className="text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-gold">Artisan Gallery</span>
            <h2 className="text-3xl font-serif font-bold text-maroon mt-2 mb-4">Fabric Textures & Crafts</h2>
            <div className="w-24 h-0.5 bg-gold mx-auto" />
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {galleryItems.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative bg-white rounded-xl overflow-hidden shadow-sm border border-gold/15 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl cursor-pointer"
              >
                <div className="relative pt-[100%] overflow-hidden bg-cream-dark">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-maroon/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center p-6 text-center text-white">
                    <h4 className="text-lg font-serif font-bold text-gold mb-2">{item.title}</h4>
                    <p className="text-xs font-sans text-cream/95 leading-relaxed">{item.caption}</p>
                  </div>
                </div>
                {/* Static Bottom Card Text */}
                <div className="p-4 text-center border-t border-gold/10 group-hover:bg-cream/20 transition-colors">
                  <h4 className="text-sm font-serif font-bold text-maroon">{item.title}</h4>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* CTA Banner */}
        <div className="bg-maroon rounded-2xl p-8 sm:p-12 text-center text-white relative overflow-hidden border border-gold/30 shadow-xl mt-16">
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#FFF8E7_1px,transparent_1px)] [background-size:16px_16px]" />
          <h2 className="text-2xl sm:text-3xl font-serif font-bold mb-4">Adorn the Heritage of Grace</h2>
          <p className="text-cream/80 text-xs sm:text-sm font-sans max-w-lg mx-auto mb-8 leading-relaxed">
            Ready to explore our curated drapes? View the entire catalog of premium silk, light cotton, and bridal collections.
          </p>
          <Link
            to="/collections"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-gold hover:bg-gold-light text-maroon font-bold font-sans text-xs uppercase tracking-wider rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            <span>Browse Catalog</span>
            <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
