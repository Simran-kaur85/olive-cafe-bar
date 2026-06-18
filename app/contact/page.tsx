"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Enquiry",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "General Enquiry",
      message: "",
    });
    setIsSuccess(false);
  };

  return (
    <div className="pt-28 pb-24 bg-white">
      {/* Contact Header */}
      <section className="relative py-16 bg-brand-sand/15 border-b border-brand-sand/30 overflow-hidden text-center">
        <div className="absolute top-0 left-0 w-72 h-72 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-brand-olive/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-6 space-y-4 z-10">
          <span className="text-xs uppercase tracking-[0.25em] text-brand-olive font-bold block">
            Get in Touch
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-brand-blue">
            Connect With Us
          </h1>
          <p className="text-sm md:text-base text-brand-charcoal/70 max-w-2xl mx-auto leading-relaxed">
            Have a question, planning a private celebration, or want to reserve a table? Reach out to us and let us bring the Mediterranean escape to you.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-7xl mx-auto px-6 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Info Details & Map (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-brand-sand/10 border border-brand-sand/40 rounded-2xl p-8 space-y-8">
              <h3 className="font-serif text-2xl font-bold text-brand-blue">
                Olive Café & Bar
              </h3>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-brand-charcoal text-sm uppercase tracking-wider">
                      Location Address
                    </h4>
                    <p className="text-xs md:text-sm text-brand-charcoal/80 mt-1 leading-relaxed">
                      SCO 3, Ground Floor, Back Entry,<br />
                      Sector 26, Chandigarh 160019
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-brand-charcoal text-sm uppercase tracking-wider">
                      Reservations & Calls
                    </h4>
                    <p className="text-xs md:text-sm text-brand-charcoal/80 mt-1">
                      <a href="tel:+919779974200" className="hover:text-brand-blue font-semibold">
                        +91 97799 74200
                      </a>
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-brand-charcoal text-sm uppercase tracking-wider">
                      General Email
                    </h4>
                    <p className="text-xs md:text-sm text-brand-charcoal/80 mt-1">
                      <a href="mailto:info@olivecafechandigarh.com" className="hover:text-brand-blue">
                        info@olivecafechandigarh.com
                      </a>
                    </p>
                  </div>
                </div>

                {/* Operating Hours */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-brand-charcoal text-sm uppercase tracking-wider">
                      Opening Hours
                    </h4>
                    <div className="text-xs md:text-sm text-brand-charcoal/80 mt-1 space-y-1">
                      <p>Mon – Thu: 12:00 PM – 12:00 AM</p>
                      <p>Fri – Sun: 12:00 PM – 01:00 AM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="w-full h-[300px] rounded-2xl overflow-hidden shadow border border-brand-sand/50">
              <iframe
                title="Olive Cafe & Bar Sector 26 Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3429.5849841804245!2d76.80486337628882!3d30.73010777458641!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m3!2sOlive%20Caf%C3%A9%20%26%20Bar!5e0!3m2!1sen!2sin!4v1718501234567!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-brand-sand/50 rounded-2xl shadow-xl shadow-brand-sand/10 p-8 md:p-10">
            <h3 className="font-serif text-2xl font-bold text-brand-blue mb-6">
              Send us a Message
            </h3>

            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-1">
                      <label htmlFor="c-name" className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal/80">
                        Your Name
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        placeholder="e.g. Vikram Sen"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 bg-brand-sand/10 border border-brand-sand/40 rounded-lg focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30 text-sm text-brand-charcoal"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label htmlFor="c-email" className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal/80">
                        Email Address
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        placeholder="e.g. vikram@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 bg-brand-sand/10 border border-brand-sand/40 rounded-lg focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30 text-sm text-brand-charcoal"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div className="space-y-1">
                      <label htmlFor="c-phone" className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal/80">
                        Phone Number
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        required
                        placeholder="e.g. +91 98765 01234"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 bg-brand-sand/10 border border-brand-sand/40 rounded-lg focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30 text-sm text-brand-charcoal"
                      />
                    </div>

                    {/* Subject */}
                    <div className="space-y-1">
                      <label htmlFor="c-subject" className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal/80">
                        Subject
                      </label>
                      <select
                        id="c-subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 bg-brand-sand/10 border border-brand-sand/40 rounded-lg focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30 text-sm text-brand-charcoal appearance-none cursor-pointer"
                      >
                        <option value="General Enquiry">General Enquiry</option>
                        <option value="Private Booking">Private Events & Catering</option>
                        <option value="Chef Feedback">Culinary Feedback</option>
                        <option value="Careers">Careers / Join the Team</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label htmlFor="c-message" className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal/80">
                      Your Message
                    </label>
                    <textarea
                      id="c-message"
                      rows={5}
                      required
                      placeholder="Write your request, proposal or message here..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-brand-sand/10 border border-brand-sand/40 rounded-lg focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30 text-sm text-brand-charcoal resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full inline-flex items-center justify-center space-x-2 bg-brand-blue hover:bg-brand-blue/90 disabled:bg-brand-blue/60 text-white text-xs font-semibold uppercase tracking-widest py-4 rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4.5 h-4.5" />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="contact-success"
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  className="text-center py-12 flex flex-col items-center justify-center space-y-4"
                >
                  <CheckCircle2 className="w-16 h-16 text-brand-olive animate-bounce" />
                  <h3 className="font-serif text-2xl font-bold text-brand-blue">
                    Message Sent Successfully!
                  </h3>
                  <div className="text-sm text-brand-charcoal/70 leading-relaxed max-w-md">
                    <p className="font-semibold text-brand-charcoal">Thank you, {formData.name}!</p>
                    <p className="mt-1">
                      Your message regarding <span className="font-semibold">{formData.subject}</span> has been routed to our Chandigarh team. We will get back to you within 24 business hours.
                    </p>
                  </div>
                  <div className="pt-6">
                    <button
                      onClick={handleReset}
                      className="px-6 py-2.5 border border-brand-sand hover:border-brand-blue text-xs font-semibold uppercase tracking-wider rounded-lg text-brand-charcoal hover:text-brand-blue transition-colors duration-300"
                    >
                      Send Another Message
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Call to action for reservation on contact page */}
      <section className="bg-brand-sand/15 py-16 mt-20 border-t border-brand-sand/30">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-blue">
            Plan a Dining Celebration?
          </h2>
          <p className="text-xs md:text-sm text-brand-charcoal/80 max-w-xl mx-auto leading-relaxed">
            Need special group seating or catering for a birthday party, corporate gathering, or anniversary? Let us make it memorable.
          </p>
          <div className="pt-2">
            <a
              href="/#reserve"
              className="inline-flex items-center space-x-2 bg-brand-olive hover:bg-brand-blue text-white text-xs font-semibold uppercase tracking-widest px-8 py-3.5 rounded-full shadow-lg transition-all duration-300"
            >
              <span>Book Group Reservation</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
