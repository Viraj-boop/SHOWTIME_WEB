import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

import galleryCorporate from "@/assets/gallery-corporate.jpg";
import galleryWedding from "@/assets/gallery-wedding.jpg";
import galleryExhibition from "@/assets/gallery-exhibition.jpg";
import galleryEntertainment from "@/assets/gallery-entertainment.jpg";
import galleryPrivate from "@/assets/gallery-private.jpg";
import galleryLaunch from "@/assets/gallery-launch.jpg";

const galleryItems = [
  { src: galleryCorporate, alt: "Corporate conference event", category: "Corporate" },
  { src: galleryWedding, alt: "Luxury wedding reception", category: "Weddings" },
  { src: galleryEntertainment, alt: "Live entertainment event", category: "Entertainment" },
  { src: galleryExhibition, alt: "Exhibition booth design", category: "Exhibitions" },
  { src: galleryPrivate, alt: "Private dinner celebration", category: "Private Events" },
  { src: galleryLaunch, alt: "Product launch event", category: "Brand Launches" },
];

const GallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="section-padding bg-background">
      <div className="container mx-auto" ref={ref}>
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-primary font-sans text-sm tracking-[0.3em] uppercase font-medium"
          >
            Our Portfolio
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-4"
          >
            Events That <span className="gold-text">Inspire</span>
          </motion.h2>
          <div className="gold-divider mx-auto" />
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.05 + i * 0.08 }}
              className="relative group cursor-pointer overflow-hidden rounded-lg aspect-[4/3]"
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <img
                src={item.src}
                alt={item.alt}
                className={`w-full h-full object-cover transition-transform duration-700 ${
                  hoveredIndex === i ? "scale-110" : "scale-100"
                }`}
                loading="lazy"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent transition-opacity duration-500 ${
                  hoveredIndex === i ? "opacity-100" : "opacity-0"
                }`}
              />
              <div
                className={`absolute bottom-0 left-0 right-0 p-6 transition-all duration-500 ${
                  hoveredIndex === i ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                <span className="text-primary text-xs font-sans tracking-[0.2em] uppercase">{item.category}</span>
                <h4 className="font-display text-lg font-semibold text-foreground mt-1">{item.alt}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
