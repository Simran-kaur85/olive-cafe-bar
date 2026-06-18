"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Lightbox from "@/components/Lightbox";

// Complete Gallery Database
const galleryCategories = [
  { id: "all", name: "All Moments" },
  { id: "interiors", name: "Interiors" },
  { id: "outdoor", name: "Outdoor Seating" },
  { id: "food", name: "Food" },
  { id: "drinks", name: "Drinks" },
  { id: "events", name: "Events" },
];

const galleryItems = [
  // INTERIORS
  {
    src: "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?q=80&w=1200",
    alt: "Luxury Santorini style dining arches and plaster decor.",
    category: "interiors",
    categoryLabel: "Interiors",
  },
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200",
    alt: "Bright white private alcove seating for intimate dinners.",
    category: "interiors",
    categoryLabel: "Interiors",
  },
  {
    src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1200",
    alt: "Premium marble bar counter and botanical display.",
    category: "interiors",
    categoryLabel: "Interiors",
  },

  // OUTDOOR SEATING
  {
    src: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1200",
    alt: "Beautiful open-air dining tables under the blue Santorini accents.",
    category: "outdoor",
    categoryLabel: "Outdoor Seating",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200",
    alt: "Garden patio dining table shaded by mature olive tree leaves.",
    category: "outdoor",
    categoryLabel: "Outdoor Seating",
  },
  {
    src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1200",
    alt: "Cozy open terrace lounge sofas for late-night cocktails.",
    category: "outdoor",
    categoryLabel: "Outdoor Seating",
  },

  // FOOD
  {
    src: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?q=80&w=1200",
    alt: "Handcrafted gourmet Mezze platter with house-made hummus.",
    category: "food",
    categoryLabel: "Food",
  },
  {
    src: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1200",
    alt: "Pan-seared Ginger Salmon with roasted asparagus.",
    category: "food",
    categoryLabel: "Food",
  },
  {
    src: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=1200",
    alt: "Fettuccine Pesto Pasta with fresh basil leaves and pine nuts.",
    category: "food",
    categoryLabel: "Food",
  },
  {
    src: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200",
    alt: "Artisanal wood-fired Mediterranean pizza with sundried tomatoes.",
    category: "food",
    categoryLabel: "Food",
  },
  {
    src: "https://images.unsplash.com/photo-1572656631137-7935297eff55?q=80&w=1200",
    alt: "Crispy tomato basil bruschetta drizzled with glaze.",
    category: "food",
    categoryLabel: "Food",
  },
  {
    src: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=1200",
    alt: "Aesthetic whipped house tiramisu dessert dusted with cocoa.",
    category: "food",
    categoryLabel: "Food",
  },

  // DRINKS
  {
    src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1200",
    alt: "Resident mixologist shaking botanical cocktails behind the counter.",
    category: "drinks",
    categoryLabel: "Drinks",
  },
  {
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200",
    alt: "Artisanal coffee pour-over ritual in the morning sun.",
    category: "drinks",
    categoryLabel: "Drinks",
  },
  {
    src: "https://images.unsplash.com/photo-1510626176961-4b57d4fbad03?q=80&w=1200",
    alt: "Chilled Cucumber Basil Tonic mocktail garnished with cucumber.",
    category: "drinks",
    categoryLabel: "Drinks",
  },
  {
    src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=1200",
    alt: "Double shot espresso extraction highlighting crema details.",
    category: "drinks",
    categoryLabel: "Drinks",
  },

  // EVENTS
  {
    src: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=1200",
    alt: "Weekly live acoustic guitar performance on the courtyard stage.",
    category: "events",
    categoryLabel: "Events",
  },
  {
    src: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1200",
    alt: "Wine tasting flight experience for groups on weekends.",
    category: "events",
    categoryLabel: "Events",
  },
  {
    src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1200",
    alt: "Premium social cocktail parties and family gatherings.",
    category: "events",
    categoryLabel: "Events",
  },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightbox, setLightbox] = useState({ isOpen: false, index: 0 });

  const filteredItems =
    activeCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => {
    setLightbox({ isOpen: true, index });
  };

  const closeLightbox = () => {
    setLightbox({ ...lightbox, isOpen: false });
  };

  const handleNavigate = (index: number) => {
    setLightbox({ ...lightbox, index });
  };

  return (
    <div className="pt-28 pb-24 bg-white">
      {/* Gallery Header */}
      <section className="relative py-16 bg-brand-sand/15 border-b border-brand-sand/30 overflow-hidden text-center">
        <div className="absolute top-0 left-0 w-72 h-72 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-brand-olive/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-6 space-y-4 z-10">
          <span className="text-xs uppercase tracking-[0.25em] text-brand-olive font-bold block">
            Visual Escape
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-brand-blue">
            The Santorini Gallery
          </h1>
          <p className="text-sm md:text-base text-brand-charcoal/70 max-w-2xl mx-auto leading-relaxed">
            Take a visual tour of Olive Café & Bar. Explore our white-and-blue spaces, handcrafted cocktails, artisanal food presentation, and live music moments.
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="max-w-7xl mx-auto px-6 mt-12">
        <div className="flex overflow-x-auto pb-4 scrollbar-thin border-b border-brand-sand/40 justify-start md:justify-center gap-2 md:gap-4 whitespace-nowrap">
          {galleryCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setLightbox({ ...lightbox, index: 0 });
              }}
              className={`px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-brand-blue text-white shadow-md shadow-brand-blue/15"
                  : "bg-brand-sand/20 hover:bg-brand-sand/40 text-brand-charcoal/80 hover:text-brand-blue"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Masonry Image Gallery */}
        <div className="mt-16 min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="masonry-grid"
            >
              {filteredItems.map((img, i) => (
                <motion.div
                  key={i}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => openLightbox(i)}
                  className="masonry-item relative rounded-2xl overflow-hidden cursor-pointer group shadow shadow-brand-sand/10 hover:shadow-xl transition-all duration-300 bg-brand-sand/5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-102"
                  />
                  {/* Glassmorphic Overlay */}
                  <div className="absolute inset-0 bg-brand-blue/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <div className="bg-white/90 backdrop-blur-md p-4 rounded-xl border border-white/20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 space-y-1">
                      <span className="text-[10px] uppercase tracking-widest font-semibold text-brand-olive">
                        {img.categoryLabel}
                      </span>
                      <p className="text-xs text-brand-charcoal font-medium line-clamp-2">
                        {img.alt}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox Integration */}
      <Lightbox
        isOpen={lightbox.isOpen}
        onClose={closeLightbox}
        images={filteredItems}
        currentIndex={lightbox.index}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
