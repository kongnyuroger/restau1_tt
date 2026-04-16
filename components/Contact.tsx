"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { openingHours } from "@/lib/data";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, delay: 0.2 + i * 0.12 },
    }),
  };

  return (
    <section id="contact" ref={ref} className="relative py-24 px-4 bg-[#120a06]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#e8671a]/30 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_#e8671a0d_0%,_transparent_60%)]" />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center text-[#e8671a] text-sm uppercase tracking-[0.25em] font-semibold mb-4"
        >
          Get in Touch
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center text-4xl sm:text-5xl font-bold text-white mb-4"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Visit Us{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e8671a] to-[#f5a623]">
            Today
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center text-white/50 max-w-xl mx-auto mb-14"
        >
          We&apos;d love to have you. Reserve a table, give us a call, or simply drop by.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: Info cards */}
          <div className="flex flex-col gap-5">
            {/* Phone */}
            <motion.div
              custom={0}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={cardVariants}
              className="flex items-center gap-5 bg-gradient-to-br from-[#2a1a10] to-[#1a0f0a] border border-white/10 rounded-2xl p-5 hover:border-[#e8671a]/30 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-[#e8671a]/15 border border-[#e8671a]/25 flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-[#e8671a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Phone</p>
                <a
                  href="tel:+15551234567"
                  id="contact-phone-link"
                  className="text-white font-semibold text-lg hover:text-[#e8671a] transition-colors"
                >
                  +1 (555) 123-4567
                </a>
              </div>
            </motion.div>

            {/* WhatsApp */}
            <motion.div
              custom={1}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={cardVariants}
              className="flex items-center gap-5 bg-gradient-to-br from-[#2a1a10] to-[#1a0f0a] border border-white/10 rounded-2xl p-5 hover:border-[#25d366]/30 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-[#25d366]/15 border border-[#25d366]/25 flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-[#25d366]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <div>
                <p className="text-white/50 text-xs uppercase tracking-wider mb-1">WhatsApp</p>
                <a
                  href="https://wa.me/15551234567?text=Hi%2C%20I%27d%20like%20to%20make%20a%20reservation"
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-whatsapp-link"
                  className="text-[#25d366] font-semibold text-lg hover:opacity-80 transition-opacity"
                >
                  Message on WhatsApp
                </a>
              </div>
            </motion.div>

            {/* Address */}
            <motion.div
              custom={2}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={cardVariants}
              className="flex items-center gap-5 bg-gradient-to-br from-[#2a1a10] to-[#1a0f0a] border border-white/10 rounded-2xl p-5 hover:border-[#e8671a]/30 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-[#e8671a]/15 border border-[#e8671a]/25 flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-[#e8671a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Address</p>
                <p className="text-white font-semibold">123 Gourmet Avenue</p>
                <p className="text-white/60 text-sm">New York, NY 10001, USA</p>
              </div>
            </motion.div>

            {/* Opening Hours */}
            <motion.div
              custom={3}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={cardVariants}
              className="bg-gradient-to-br from-[#2a1a10] to-[#1a0f0a] border border-white/10 rounded-2xl p-5"
            >
              <p className="text-[#e8671a] text-xs uppercase tracking-wider font-semibold mb-4 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Opening Hours
              </p>
              <div className="space-y-2">
                {openingHours.map((row) => (
                  <div key={row.day} className="flex justify-between items-center text-sm">
                    <span className="text-white/60">{row.day}</span>
                    <span className="text-white font-medium">{row.hours}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Map */}
          <motion.div
            custom={4}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={cardVariants}
            className="rounded-2xl overflow-hidden border border-white/10 min-h-[400px] lg:min-h-0"
          >
            <iframe
              title="La Bella Cucina Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.999935009456!2d-74.00601518459418!3d40.71277537933096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a316e5b0ccb%3A0xb78c4e0857be2b07!2sLower%20Manhattan%2C%20New%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1657893216024!5m2!1sen!2sus"
              className="w-full h-full grayscale brightness-75 contrast-110"
              style={{ minHeight: "400px", border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/40"
        >
          <p>© {new Date().getFullYear()} La Bella Cucina. All rights reserved.</p>
          <p>Made with ❤️ and great food.</p>
        </motion.div>
      </div>
    </section>
  );
}
