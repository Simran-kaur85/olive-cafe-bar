"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/#about" },
    { name: "Menu", href: "/menu" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-brand-sand/30 py-4 shadow-sm"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col group select-none">
          <span className="font-serif text-2xl lg:text-3xl tracking-widest text-brand-blue font-bold transition-all duration-300 group-hover:text-brand-olive">
            OLIVE
          </span>
          <span className="text-[10px] uppercase tracking-[0.25em] text-brand-olive font-semibold -mt-1 transition-all duration-300 group-hover:text-brand-blue">
            Café & Bar
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-xs tracking-widest uppercase font-semibold transition-colors hover:text-brand-blue duration-300 relative py-1 ${
                  isActive ? "text-brand-blue" : "text-brand-charcoal/80"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.span
                    layoutId="underline"
                    className="absolute left-0 bottom-0 w-full h-[2px] bg-brand-blue"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="hidden md:block">
          <Link
            href="/#reserve"
            className="inline-flex items-center space-x-2 bg-brand-blue hover:bg-brand-blue/90 text-white text-xs font-semibold uppercase tracking-widest px-6 py-3 rounded-full shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Reserve Table</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-brand-charcoal focus:outline-none p-1"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-b border-brand-sand/30 shadow-lg overflow-hidden"
          >
            <div className="px-6 py-8 space-y-6 flex flex-col items-center text-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm tracking-wider uppercase font-semibold text-brand-charcoal/90 hover:text-brand-blue"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/#reserve"
                onClick={() => setIsOpen(false)}
                className="w-full inline-flex justify-center items-center space-x-2 bg-brand-blue text-white text-xs font-semibold uppercase tracking-widest py-3.5 rounded-full shadow-md"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve Table</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
