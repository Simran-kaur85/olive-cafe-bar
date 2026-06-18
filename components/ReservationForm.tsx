"use client";

import { useState } from "react";
import { Calendar, Users, Clock, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ReservationForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    guests: "2 Guests",
    date: "",
    time: "7:00 PM",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Mock API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 1800);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      guests: "2 Guests",
      date: "",
      time: "7:00 PM",
    });
    setIsSuccess(false);
  };

  return (
    <div className="bg-white border border-brand-sand/50 rounded-2xl shadow-xl shadow-brand-sand/15 p-8 relative overflow-hidden">
      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.form
            key="reservation-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name field */}
              <div className="space-y-1">
                <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal/80">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="e.g. Kabir Malhotra"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-brand-sand/10 border border-brand-sand/40 rounded-lg focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30 text-sm text-brand-charcoal transition-all"
                />
              </div>

              {/* Phone field */}
              <div className="space-y-1">
                <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal/80">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  placeholder="e.g. +91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-brand-sand/10 border border-brand-sand/40 rounded-lg focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30 text-sm text-brand-charcoal transition-all"
                />
              </div>
            </div>

            {/* Email field */}
            <div className="space-y-1">
              <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal/80">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="e.g. kabir@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-brand-sand/10 border border-brand-sand/40 rounded-lg focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30 text-sm text-brand-charcoal transition-all"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Guests Count */}
              <div className="space-y-1">
                <label htmlFor="guests" className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal/80 block">
                  Guests
                </label>
                <div className="relative">
                  <Users className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-olive pointer-events-none" />
                  <select
                    id="guests"
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-brand-sand/10 border border-brand-sand/40 rounded-lg focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30 text-sm text-brand-charcoal transition-all appearance-none cursor-pointer"
                  >
                    {["1 Guest", "2 Guests", "3 Guests", "4 Guests", "5 Guests", "6+ Guests"].map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Date selection */}
              <div className="space-y-1">
                <label htmlFor="date" className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal/80 block">
                  Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-olive pointer-events-none" />
                  <input
                    id="date"
                    type="date"
                    required
                    min={new Date().toISOString().split("T")[0]}
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-brand-sand/10 border border-brand-sand/40 rounded-lg focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30 text-sm text-brand-charcoal transition-all cursor-pointer"
                  />
                </div>
              </div>

              {/* Time selection */}
              <div className="space-y-1">
                <label htmlFor="time" className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal/80 block">
                  Time
                </label>
                <div className="relative">
                  <Clock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-olive pointer-events-none" />
                  <select
                    id="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-brand-sand/10 border border-brand-sand/40 rounded-lg focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30 text-sm text-brand-charcoal transition-all appearance-none cursor-pointer"
                  >
                    {[
                      "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
                      "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM",
                      "10:00 PM", "10:30 PM", "11:00 PM"
                    ].map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full inline-flex items-center justify-center space-x-2 bg-brand-blue hover:bg-brand-blue/90 disabled:bg-brand-blue/60 text-white text-sm font-semibold uppercase tracking-widest py-4 rounded-xl shadow-lg shadow-brand-blue/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <div className="w-4.5 h-4.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Securing Table...</span>
                </>
              ) : (
                <>
                  <span>Request Mediterranean Escape</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="reservation-success"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="text-center py-10 flex flex-col items-center justify-center space-y-4"
          >
            <CheckCircle2 className="w-16 h-16 text-brand-olive animate-bounce" />
            <h3 className="font-serif text-2xl font-bold text-brand-blue">
              Your Escape is Requested!
            </h3>
            <div className="text-sm text-brand-charcoal/70 leading-relaxed max-w-md">
              <p className="font-semibold text-brand-charcoal">Hi {formData.name},</p>
              <p className="mt-1">
                We've received your request for <span className="font-semibold">{formData.guests}</span> on{" "}
                <span className="font-semibold">{formData.date}</span> at <span className="font-semibold">{formData.time}</span>.
              </p>
              <p className="mt-2 text-xs text-brand-olive font-medium">
                We will send a confirmation SMS & Email shortly.
              </p>
            </div>

            <div className="pt-6 flex space-x-4">
              <button
                onClick={handleReset}
                className="px-6 py-2.5 border border-brand-sand hover:border-brand-blue text-xs font-semibold uppercase tracking-wider rounded-lg text-brand-charcoal hover:text-brand-blue transition-all duration-300"
              >
                Book Another Table
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
