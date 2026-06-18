import Link from "next/link";
import { Instagram, Facebook, MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-brand-sand/50 text-brand-charcoal">
      {/* Upper Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand Information */}
        <div className="space-y-6">
          <Link href="/" className="flex flex-col inline-block">
            <span className="font-serif text-3xl tracking-widest text-brand-blue font-bold">
              OLIVE
            </span>
            <span className="text-xs uppercase tracking-[0.25em] text-brand-olive font-semibold -mt-1">
              Café & Bar
            </span>
          </Link>
          <p className="text-sm text-brand-charcoal/70 leading-relaxed max-w-sm">
            Escape to the Mediterranean without leaving Chandigarh. A luxury Santorini-inspired oasis of fine dining, artisanal coffee, and signature mixology.
          </p>
          <div className="flex space-x-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-brand-sand flex items-center justify-center text-brand-charcoal/70 hover:text-brand-blue hover:border-brand-blue transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-4.5 h-4.5" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-brand-sand flex items-center justify-center text-brand-charcoal/70 hover:text-brand-blue hover:border-brand-blue transition-all duration-300"
              aria-label="Facebook"
            >
              <Facebook className="w-4.5 h-4.5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-6">
          <h4 className="font-serif text-lg tracking-wider text-brand-blue font-semibold">
            Discover
          </h4>
          <ul className="space-y-3">
            {[
              { name: "Home", href: "/" },
              { name: "About Us", href: "/#about" },
              { name: "Our Menu", href: "/menu" },
              { name: "Gallery", href: "/gallery" },
              { name: "Contact & Directions", href: "/contact" },
              { name: "Book a Table", href: "/#reserve" },
            ].map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="text-sm text-brand-charcoal/80 hover:text-brand-blue transition-colors duration-300"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Operating Hours */}
        <div className="space-y-6">
          <h4 className="font-serif text-lg tracking-wider text-brand-blue font-semibold">
            Hours of Escape
          </h4>
          <div className="space-y-4">
            <div className="flex items-start space-x-3 text-sm text-brand-charcoal/80">
              <Clock className="w-4 h-4 mt-0.5 text-brand-olive shrink-0" />
              <div>
                <p className="font-semibold text-brand-charcoal">Monday – Thursday</p>
                <p className="text-xs text-brand-charcoal/60 mt-0.5">12:00 PM – 12:00 AM</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 text-sm text-brand-charcoal/80">
              <Clock className="w-4 h-4 mt-0.5 text-brand-olive shrink-0" />
              <div>
                <p className="font-semibold text-brand-charcoal">Friday – Sunday</p>
                <p className="text-xs text-brand-charcoal/60 mt-0.5">12:00 PM – 01:00 AM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact details */}
        <div className="space-y-6">
          <h4 className="font-serif text-lg tracking-wider text-brand-blue font-semibold">
            Our Oasis
          </h4>
          <div className="space-y-4">
            <div className="flex items-start space-x-3 text-sm text-brand-charcoal/80">
              <MapPin className="w-4 h-4 mt-0.5 text-brand-olive shrink-0" />
              <p className="leading-relaxed">
                SCO 3, Ground Floor, Back Entry, Sector 26, Chandigarh 160019
              </p>
            </div>
            <div className="flex items-start space-x-3 text-sm text-brand-charcoal/80">
              <Phone className="w-4 h-4 mt-0.5 text-brand-olive shrink-0" />
              <a href="tel:+919779974200" className="hover:text-brand-blue transition-colors">
                +91 97799 74200
              </a>
            </div>
            <div className="flex items-start space-x-3 text-sm text-brand-charcoal/80">
              <Mail className="w-4 h-4 mt-0.5 text-brand-olive shrink-0" />
              <a href="mailto:info@olivecafechandigarh.com" className="hover:text-brand-blue transition-colors">
                info@olivecafechandigarh.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Footer */}
      <div className="border-t border-brand-sand/30 bg-brand-sand/10 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-xs text-brand-charcoal/50 space-y-4 md:space-y-0">
          <p>© {currentYear} Olive Café & Bar. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="/privacy" className="hover:text-brand-blue transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-brand-blue transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
