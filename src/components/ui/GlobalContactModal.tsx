"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";

export function GlobalContactModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const hasClosed = localStorage.getItem("forbtech_contact_closed");
    const hasSubmitted = localStorage.getItem("forbtech_contact_submitted");

    if (hasClosed || hasSubmitted) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 20000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem("forbtech_contact_closed", "true");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    formData.append("access_key", "0c894215-2a87-4b5f-ac92-962b88e0b35c");
    formData.append("subject", "New Project Lead from ForbTech Website!");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setIsSubmitted(true);
        localStorage.setItem("forbtech_contact_submitted", "true");
        setTimeout(() => {
          setIsOpen(false);
        }, 4000);
      } else {
        alert("Something went wrong. Please try emailing us directly.");
      }
    } catch {
      alert("Network error. Please try emailing us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-6 pointer-events-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[#0d1220]/35 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            className="relative w-full max-w-lg glass-sheet-surface rounded-[30px] overflow-hidden"
          >
            <div className="p-7 md:p-9 flex flex-col relative z-10">
              <button
                onClick={handleClose}
                aria-label="Close modal"
                className="lg-tap absolute top-4 right-4 w-9 h-9 rounded-full glass-pill-white flex items-center justify-center text-[#374157] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center text-center py-8">
                  <div className="w-12 h-12 rounded-full bg-[#0071e3]/11 text-[#0071e3] flex items-center justify-center mb-4">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h4 className="text-2xl font-extrabold tracking-[-0.03em] mb-2 text-[#0d1220]">
                    Message Received
                  </h4>
                  <p className="text-[#374157] text-[0.88rem] max-w-[300px] leading-[1.55]">
                    Thank you for reaching out. Founder Aryan will evaluate your project and reply within 24 hours.
                  </p>
                </div>
              ) : (
                <>
                  <div className="text-center mb-6 px-2">
                    <span className="lg-kicker mb-1.5">Direct Consultation</span>
                    <h2 className="text-[1.6rem] font-extrabold tracking-[-0.034em] text-[#0d1220] mb-2">
                      Ready to build your digital presence?
                    </h2>
                    <p className="text-[0.86rem] text-[#374157] leading-[1.52]">
                      Share your goals. We send a fixed-price technical blueprint within 24 hours.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        name="name"
                        required
                        className="w-full bg-white/80 border border-[#0d1220]/10 rounded-[16px] px-4 py-2.5 min-h-[44px] text-[0.88rem] outline-none focus:border-[#0071e3] focus:bg-white text-[#0d1220] placeholder:text-[#606d85]"
                        placeholder="Your Name"
                      />
                      <input
                        type="email"
                        name="email"
                        required
                        className="w-full bg-white/80 border border-[#0d1220]/10 rounded-[16px] px-4 py-2.5 min-h-[44px] text-[0.88rem] outline-none focus:border-[#0071e3] focus:bg-white text-[#0d1220] placeholder:text-[#606d85]"
                        placeholder="Email Address"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="tel"
                        name="phone"
                        required
                        className="w-full bg-white/80 border border-[#0d1220]/10 rounded-[16px] px-4 py-2.5 min-h-[44px] text-[0.88rem] outline-none focus:border-[#0071e3] focus:bg-white text-[#0d1220] placeholder:text-[#606d85]"
                        placeholder="Phone / WhatsApp"
                      />
                      <select
                        name="project_type"
                        required
                        defaultValue=""
                        className="w-full bg-white/80 border border-[#0d1220]/10 rounded-[16px] px-4 py-2.5 min-h-[44px] text-[0.88rem] outline-none focus:border-[#0071e3] focus:bg-white text-[#0d1220] cursor-pointer"
                      >
                        <option value="" disabled hidden>
                          What do you need?
                        </option>
                        <option value="Website Development">Website Development</option>
                        <option value="Google Business SEO">Google Business SEO</option>
                        <option value="Custom Web / Mobile App">Custom Web / Mobile App</option>
                        <option value="WhatsApp Store / E-commerce">WhatsApp Store / E-commerce</option>
                      </select>
                    </div>

                    <textarea
                      name="message"
                      required
                      rows={3}
                      className="w-full bg-white/80 border border-[#0d1220]/10 rounded-[16px] px-4 py-2.5 text-[0.88rem] outline-none focus:border-[#0071e3] focus:bg-white text-[#0d1220] resize-none placeholder:text-[#606d85]"
                      placeholder="Tell us about your business and goals..."
                    />

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="lg-tap w-full rounded-full glass-pill-dark text-white min-h-[46px] mt-1 disabled:opacity-50 font-semibold text-[0.88rem] cursor-pointer"
                    >
                      {isSubmitting ? "Sending..." : "Request Free Consultation"}
                    </button>
                  </form>

                  <p className="text-center text-[0.72rem] text-[#606d85] mt-3.5">
                    Your details remain strictly confidential and are never shared.
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
