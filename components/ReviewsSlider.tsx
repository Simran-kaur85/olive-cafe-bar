"use client";

import { useState, useEffect, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    rating: 5,
    text: "Amazing food and ambience. Definitely recommend the pasta, coffee and tiramisu.",
    author: "Rohan Malhotra",
    role: "Regular Guest",
  },
  {
    rating: 5,
    text: "Truly a slice of Santorini in Chandigarh. The open-air seating under the warm light makes for an unforgettable dinner date.",
    author: "Ananya Sharma",
    role: "Lifestyle Blogger",
  },
  {
    rating: 5,
    text: "Mediterranean vibes and aesthetically pleasing atmosphere. The cocktails are handcrafted to perfection, and the mezze platter is a must-try.",
    author: "Dr. Kabir Singh",
    role: "Local Foodie",
  },
  {
    rating: 5,
    text: "The perfect escape from the bustle of Sector 26. Excellent service, artisanal coffee, and the wood-fired pizzas are out of this world.",
    author: "Mehak Preet",
    role: "Corporate Executive",
  },
];

export default function ReviewsSlider() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const nextSlide = useCallback(() => {
    setDirection(1);
    setIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeInOut" },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: { duration: 0.5, ease: "easeInOut" },
    }),
  };

  return (
    <div className="relative max-w-4xl mx-auto px-12 py-10 bg-white border border-brand-sand/50 rounded-2xl shadow-xl shadow-brand-sand/10">
      {/* Testimonial slider view */}
      <div className="relative overflow-hidden h-[240px] sm:h-[180px] flex items-center justify-center">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={index}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="w-full text-center flex flex-col items-center justify-center space-y-4"
          >
            {/* Stars */}
            <div className="flex space-x-1 justify-center">
              {[...Array(testimonials[index].rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-brand-terracotta text-brand-terracotta" />
              ))}
            </div>

            {/* Review Text */}
            <p className="font-serif italic text-lg md:text-xl text-brand-charcoal leading-relaxed max-w-2xl px-4">
              "{testimonials[index].text}"
            </p>

            {/* Author */}
            <div>
              <p className="font-semibold text-brand-blue tracking-wide uppercase text-sm">
                {testimonials[index].author}
              </p>
              <p className="text-xs text-brand-olive font-medium mt-0.5">
                {testimonials[index].role}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full border border-brand-sand/60 text-brand-charcoal/60 hover:text-brand-blue hover:border-brand-blue transition-all duration-300 bg-white hover:-translate-x-0.5"
        aria-label="Previous testimonial"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full border border-brand-sand/60 text-brand-charcoal/60 hover:text-brand-blue hover:border-brand-blue transition-all duration-300 bg-white hover:translate-x-0.5"
        aria-label="Next testimonial"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Pagination Dots */}
      <div className="flex justify-center space-x-2.5 mt-6">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setDirection(i > index ? 1 : -1);
              setIndex(i);
            }}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === index ? "w-6 bg-brand-blue" : "bg-brand-sand hover:bg-brand-olive"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
