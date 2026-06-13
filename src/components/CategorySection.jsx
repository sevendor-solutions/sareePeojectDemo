import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function CategorySection() {
  const navigate = useNavigate();

  const categories = [
    {
      name: "Silk Sarees",
      filterName: "Silk",
      image: "/images/silk_category.png",
      description: "Luxurious Banarasi & Kanjeevaram weaves with golden borders.",
      count: "3 Styles"
    },
    {
      name: "Cotton Sarees",
      filterName: "Cotton",
      image: "/images/cotton_category.png",
      description: "Comfortable, breathable handloom linen & Chanderi cottons.",
      count: "3 Styles"
    },
    {
      name: "Designer Sarees",
      filterName: "Designer",
      image: "/images/designer_category.png",
      description: "Modern sequined, organza & satin crepe occasion drapes.",
      count: "3 Styles"
    },
    {
      name: "Bridal Sarees",
      filterName: "Bridal",
      image: "/images/bridal_category.png",
      description: "Regal embroidered velvet & heavy zardosi bridal sets.",
      count: "3 Styles"
    },
  ];

  const handleCategoryClick = (categoryName) => {
    navigate("/collections", { state: { category: categoryName } });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 80, damping: 18 }
    }
  };

  return (
    <section className="py-16 bg-cream-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-gold">Shop by Category</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-maroon mt-2 mb-4">Curated Heritage Collections</h2>
          <div className="w-24 h-0.5 bg-gold mx-auto mb-4" />
          <p className="text-slate-600 text-xs sm:text-sm font-sans">
            Explore our collections handpicked for every season, celebration, and statement of beauty.
          </p>
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {categories.map((category) => (
            <motion.div
              key={category.name}
              variants={cardVariants}
              onClick={() => handleCategoryClick(category.filterName)}
              className="group cursor-pointer relative bg-white rounded-lg shadow-md hover:shadow-xl border border-gold/10 overflow-hidden transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Image Container with Zoom */}
              <div className="relative h-72 w-full overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                {/* Semi-transparent Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-maroon/90 via-maroon/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />
              </div>

              {/* Text / Info Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end text-white z-10">
                <span className="text-[10px] uppercase tracking-widest text-gold font-bold mb-1">
                  {category.count}
                </span>
                <h3 className="text-xl font-serif font-bold group-hover:text-gold transition-colors duration-300">
                  {category.name}
                </h3>
                <p className="text-xs text-cream/80 font-sans mt-2 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {category.description}
                </p>
                <div className="mt-4 flex items-center text-xs font-sans font-bold text-gold group-hover:underline">
                  <span>Explore Now</span>
                  <span className="ml-1.5 transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                </div>
              </div>

              {/* Top border accent on hover */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gold transform -translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
