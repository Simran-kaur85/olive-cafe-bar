"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  UtensilsCrossed,
  Music,
  Wine,
  Coffee,
  Trees,
  ArrowRight,
  Phone,
  MapPin,
  Compass,
} from "lucide-react";
import { motion } from "framer-motion";
import ReviewsSlider from "@/components/ReviewsSlider";
import ReservationForm from "@/components/ReservationForm";
import Lightbox from "@/components/Lightbox";

// Showcase Dishes data
const signatureDishes = [
  {
    name: "Ginger Salmon",
    description: "Pan-seared Atlantic salmon with ginger-glaze sauce, served on a bed of roasted seasonal vegetables.",
    price: "₹725",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1200",
  },
  {
    name: "Pesto Pasta",
    description: "Freshly rolled fettuccine tossed in a rich basil pesto sauce, topped with toasted pine nuts and shaved parmesan.",
    price: "₹545",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=1200",
  },
  {
    name: "Mediterranean Pizza",
    description: "Authentic wood-fired sourdough crust with crumbled feta, kalamata olives, sundried tomatoes, and wild arugula.",
    price: "₹595",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200",
  },
  {
    name: "Classic Bruschetta",
    description: "Toasted artisan sourdough rubbed with garlic, topped with marinated heirloom tomatoes, fresh basil, and balsamic glaze.",
    price: "₹395",
    image: "https://images.unsplash.com/photo-1572656631137-7935297eff55?q=80&w=1200",
  },
  {
    name: "Signature Mezze Platter",
    description: "Selection of homemade hummus, tzatziki, tabbouleh, kalamata olives, house falafel, and grilled, warm pita bread.",
    price: "₹645",
    image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?q=80&w=1200",
  },
  {
    name: "Brioche French Toast",
    description: "Thick brioche slices soaked in vanilla batter, grilled golden, topped with fresh mixed berries and pure maple syrup.",
    price: "₹425",
    image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?q=80&w=1200",
  },
  {
    name: "Tiramisu della Casa",
    description: "Classic Italian espresso-soaked ladyfingers, whipped mascarpone cream, dusted with premium dark cocoa powder.",
    price: "₹445",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=1200",
  },
];

// Experience sections
const experiences = [
  {
    title: "Romantic Dinners",
    description: "Soft string lights, premium white drapes, and candles set the stage for an unforgettable evening under the stars.",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1200",
  },
  {
    title: "Weekend Brunches",
    description: "Bright sunlight, freshly brewed coffee, artisanal bakery items, and lively chats in our open-air courtyard.",
    image: "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?q=80&w=1200",
  },
  {
    title: "Cocktail Evenings",
    description: "Sip on signature botanical gin fusions and hand-shaken martinis crafted by our resident mixologists.",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1200",
  },
];

// Gallery images
const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1200",
    alt: "Elegantly arranged tables in our open-air Santorini courtyard.",
    category: "Outdoor Seating",
  },
  {
    src: "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?q=80&w=1200",
    alt: "Luxury Mediterranean white arches and aesthetic details.",
    category: "Interiors",
  },
  {
    src: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?q=80&w=1200",
    alt: "Beautiful gourmet food presentation on Mediterranean plates.",
    category: "Food",
  },
  {
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200",
    alt: "Barista preparing an artisanal pour-over coffee.",
    category: "Drinks",
  },
  {
    src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1200",
    alt: "Custom craft cocktail shaking at the bar.",
    category: "Drinks",
  },
  {
    src: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=1200",
    alt: "Weekly live acoustic music evenings under string lights.",
    category: "Events",
  },
];

export default function Home() {
  const [lightbox, setLightbox] = useState({ isOpen: false, index: 0 });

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
    <div className="relative">
      {/* 1. Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0.1)), url('https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1920')`,
          }}
        />
        {/* Santorini Light Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-sand/30 via-white/40 to-brand-blue/10 pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-6 text-center space-y-8 mt-16 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <span className="text-brand-olive font-semibold tracking-[0.3em] text-xs md:text-sm uppercase block">
              Escape to the Mediterranean
            </span>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-brand-blue font-bold tracking-tight leading-tight">
              Chandigarh's <br />
              <span className="text-brand-charcoal">Mediterranean Escape</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base md:text-lg lg:text-xl text-brand-charcoal/80 max-w-3xl mx-auto font-medium leading-relaxed"
          >
            Experience handcrafted cuisine, signature cocktails, artisanal coffee, and Santorini-inspired ambience at Olive Café & Bar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Link
              href="#reserve"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-brand-blue hover:bg-brand-blue/90 text-white text-xs font-semibold uppercase tracking-widest px-8 py-4 rounded-full shadow-xl shadow-brand-blue/20 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4" />
              <span>Reserve a Table</span>
            </Link>
            <Link
              href="/menu"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-white/95 hover:bg-white text-brand-charcoal border border-brand-sand/65 hover:border-brand-blue text-xs font-semibold uppercase tracking-widest px-8 py-4 rounded-full shadow-md transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>Explore Menu</span>
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
          <span className="text-[10px] tracking-[0.25em] text-brand-olive uppercase font-bold mb-1">
            Scroll
          </span>
          <div className="w-1.5 h-6 rounded-full bg-brand-olive/50" />
        </div>
      </section>

      {/* 2. About Section */}
      <section id="about" className="py-24 bg-white relative overflow-hidden">
        {/* Soft olive accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-olive/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Split layout: Text content */}
            <div className="space-y-8">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-[0.2em] font-semibold text-brand-olive block">
                  Our Story
                </span>
                <h2 className="font-serif text-3xl md:text-5xl font-bold text-brand-blue leading-tight">
                  Where Chandigarh Meets Santorini
                </h2>
              </div>
              <div className="space-y-6 text-brand-charcoal/80 text-sm md:text-base leading-relaxed">
                <p>
                  Tucked away inside Sector 26, Olive Café & Bar captures the rustic elegance of a coastal Greek villa. Stepping through our gates, you are welcomed by pristine white walls, cascading bougainvillea, and the cool shade of lush green olive trees.
                </p>
                <p>
                  Our kitchen serves an array of handcrafted Mediterranean specialties, fresh-rolled pasta, and signature wood-fired pizzas, paired perfectly with our award-winning specialty coffee and hand-shaken cocktails.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-brand-sand/40">
                <div className="space-y-1">
                  <h4 className="font-bold text-brand-blue text-sm uppercase tracking-wide">
                    Elegant Ambience
                  </h4>
                  <p className="text-xs text-brand-charcoal/70">Instagram-worthy white & blue outdoor dining courtyard.</p>
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-brand-blue text-sm uppercase tracking-wide">
                    Crafted Hospitality
                  </h4>
                  <p className="text-xs text-brand-charcoal/70">Impeccable dining experience with premium tableside service.</p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/menu"
                  className="inline-flex items-center space-x-2 text-brand-olive hover:text-brand-blue text-xs font-bold uppercase tracking-widest group transition-colors duration-300"
                >
                  <span>Learn more about our cuisine</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Split layout: Image grid */}
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-8">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1541532713592-79a0317b6b77?q=80&w=1200"
                  alt="Mediterranean dining spread"
                  className="rounded-2xl shadow-xl w-full h-[400px] object-cover hover:scale-[1.01] transition-transform duration-500"
                />
              </div>
              <div className="col-span-4 flex flex-col justify-end space-y-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600"
                  alt="Artisanal pour over coffee"
                  className="rounded-2xl shadow-lg w-full h-[180px] object-cover hover:scale-[1.01] transition-transform duration-500"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=600"
                  alt="Elegant cocktail close up"
                  className="rounded-2xl shadow-lg w-full h-[180px] object-cover hover:scale-[1.01] transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why Guests Love Olive */}
      <section className="py-24 bg-brand-sand/15 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-brand-olive">
              The Olive Experience
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-brand-blue">
              Why Guests Love Olive
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: UtensilsCrossed,
                title: "Signature Pizzas",
                desc: "Wood-fired artisanal sourdough pizzas topped with imported cheeses and fresh seasonal ingredients.",
              },
              {
                icon: UtensilsCrossed,
                title: "Fresh Pasta",
                desc: "House-made fresh pasta rolled daily and cooked al dente in classic, aromatic Mediterranean recipes.",
              },
              {
                icon: Coffee,
                title: "Artisanal Coffee",
                desc: "Ethically sourced Single-Origin coffee beans ground fresh and prepared by award-winning baristas.",
              },
              {
                icon: Wine,
                title: "Crafted Cocktails",
                desc: "Botanical gin infusions and modern cocktails shaken with fresh herbs, organic fruits, and premium spirits.",
              },
              {
                icon: Music,
                title: "Live Music Evenings",
                desc: "Candid acoustic music sessions under warm fairy lights, providing a premium bar experience.",
              },
              {
                icon: Trees,
                title: "Mediterranean Atmosphere",
                desc: "Stunning open-air garden terrace with Santorini-themed decor, white walls, and olive trees.",
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl border border-brand-sand/40 hover:border-brand-blue shadow-lg shadow-brand-sand/5 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-sand/20 group-hover:bg-brand-blue/15 flex items-center justify-center text-brand-olive group-hover:text-brand-blue transition-colors duration-300 mb-6">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-brand-blue group-hover:text-brand-olive transition-colors duration-300 mb-3">
                  {feature.title}
                </h3>
                <p className="text-xs md:text-sm text-brand-charcoal/70 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Signature Dishes Showcase */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-brand-olive">
                From Our Kitchen
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-brand-blue">
                Signature Culinary Creations
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center space-x-2 bg-brand-olive hover:bg-brand-blue text-white text-xs font-semibold uppercase tracking-widest px-6 py-3.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 self-start"
            >
              <span>View Full Menu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {signatureDishes.slice(0, 6).map((dish, i) => (
              <motion.div
                key={dish.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative bg-white border border-brand-sand/40 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 flex flex-col h-full"
              >
                {/* Card Image */}
                <div className="relative overflow-hidden h-[240px] w-full shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Card Content */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div className="space-y-2">
                    <div className="flex justify-between items-baseline gap-2">
                      <h3 className="font-serif text-lg font-bold text-brand-charcoal group-hover:text-brand-blue transition-colors duration-300">
                        {dish.name}
                      </h3>
                      <span className="font-sans font-bold text-brand-olive shrink-0 text-sm">
                        {dish.price}
                      </span>
                    </div>
                    <p className="text-xs md:text-sm text-brand-charcoal/70 leading-relaxed">
                      {dish.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Experience Section */}
      <section className="py-24 bg-brand-sand/10 border-y border-brand-sand/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-brand-olive">
              Moments That Matter
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-brand-blue">
              More Than Dining
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {experiences.map((exp) => (
              <div
                key={exp.title}
                className="group relative bg-white border border-brand-sand/30 rounded-2xl overflow-hidden shadow-lg shadow-brand-sand/5"
              >
                <div className="relative overflow-hidden h-[300px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/70 via-brand-charcoal/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                    <h3 className="font-serif text-xl font-bold">{exp.title}</h3>
                    <p className="text-xs text-white/95 leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Ambience Gallery (Pinterest Style with Lightbox) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-brand-olive">
                Capture the Atmosphere
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-brand-blue">
                Ambience Gallery
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center space-x-2 text-brand-olive hover:text-brand-blue text-xs font-bold uppercase tracking-widest group transition-colors duration-300"
            >
              <span>Explore full gallery page</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Pinterest Masonry Grid */}
          <div className="masonry-grid">
            {galleryImages.map((img, i) => (
              <div
                key={i}
                onClick={() => openLightbox(i)}
                className="masonry-item relative rounded-2xl overflow-hidden cursor-pointer group shadow shadow-brand-sand/10 hover:shadow-xl transition-all duration-300 bg-brand-sand/5"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-102"
                />
                {/* Glassmorphic hover details */}
                <div className="absolute inset-0 bg-brand-blue/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="bg-white/90 backdrop-blur-md p-4 rounded-xl border border-white/20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 space-y-1">
                    <span className="text-[10px] uppercase tracking-widest font-semibold text-brand-olive">
                      {img.category}
                    </span>
                    <p className="text-xs text-brand-charcoal font-medium line-clamp-1">
                      {img.alt}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery Lightbox */}
        <Lightbox
          isOpen={lightbox.isOpen}
          onClose={closeLightbox}
          images={galleryImages}
          currentIndex={lightbox.index}
          onNavigate={handleNavigate}
        />
      </section>

      {/* 7. Customer Reviews Section */}
      <section className="py-24 bg-brand-sand/15 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-brand-olive">
              Guest Testimonials
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-brand-blue">
              Loved by Our Guests
            </h2>
          </div>

          <ReviewsSlider />
        </div>
      </section>

      {/* 8. Reservation CTA Section */}
      <section id="reserve" className="py-24 bg-white relative">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[35%] h-[70%] rounded-r-[50px] bg-brand-sand/10 border-y border-r border-brand-sand/20 hidden lg:block -z-10" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* CTA Intro Text */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-brand-olive">
                Experience Luxury
              </span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-blue leading-tight">
                Reserve Your Table
              </h2>
              <p className="text-brand-charcoal/80 text-sm md:text-base leading-relaxed">
                Secure your table in our open-air courtyard or private lounge dining cabins. Join us at Olive Café & Bar for an unforgettable Mediterranean dining experience under the Chandigarh sky.
              </p>
              <div className="space-y-3 pt-2">
                <p className="text-xs text-brand-charcoal/60 uppercase font-bold tracking-wider">
                  Booking Note:
                </p>
                <ul className="text-xs text-brand-charcoal/80 space-y-2 list-disc pl-4">
                  <li>For parties larger than 6 guests, please call us directly.</li>
                  <li>We hold tables for a maximum of 15 minutes past reservation time.</li>
                  <li>Please mention any dietary requirements or celebrations in your call.</li>
                </ul>
              </div>
            </div>

            {/* Table booking form */}
            <div className="lg:col-span-7">
              <ReservationForm />
            </div>
          </div>
        </div>
      </section>

      {/* 9. Location & Interactive Map Section */}
      <section className="py-24 bg-brand-sand/15 border-t border-brand-sand/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Map Embed Frame */}
            <div className="w-full h-[350px] md:h-[450px] rounded-2xl overflow-hidden shadow-lg border border-brand-sand/50">
              <iframe
                title="Olive Cafe & Bar Chandigarh Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3429.5849841804245!2d76.80486337628882!3d30.73010777458641!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m3!2sOlive%20Caf%C3%A9%20%26%20Bar!5e0!3m2!1sen!2sin!4v1718501234567!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Address Info Cards */}
            <div className="space-y-8">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-[0.2em] font-semibold text-brand-olive block">
                  Find Your Escape
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-blue">
                  Olive Café & Bar
                </h2>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-charcoal text-sm uppercase tracking-wider">
                      Location Address
                    </h4>
                    <p className="text-xs md:text-sm text-brand-charcoal/80 mt-1 leading-relaxed">
                      SCO 3, Ground Floor, Back Entry,<br />
                      Sector 26, Chandigarh 160019
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-charcoal text-sm uppercase tracking-wider">
                      Phone Reservation
                    </h4>
                    <p className="text-xs md:text-sm text-brand-charcoal/80 mt-1">
                      <a href="tel:+919779974200" className="hover:text-brand-blue font-semibold">
                        +91 97799 74200
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <a
                  href="https://maps.google.com/?q=Olive+Café+%26+Bar+Sector+26+Chandigarh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-brand-blue hover:bg-brand-blue/90 text-white text-xs font-semibold uppercase tracking-widest px-6 py-3.5 rounded-full shadow transition-all duration-300"
                >
                  <Compass className="w-4 h-4" />
                  <span>Get Directions</span>
                </a>
                <a
                  href="tel:+919779974200"
                  className="inline-flex items-center space-x-2 bg-white hover:bg-brand-sand/10 text-brand-charcoal border border-brand-sand hover:border-brand-blue text-xs font-semibold uppercase tracking-widest px-6 py-3.5 rounded-full transition-all duration-300"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call to Book</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
