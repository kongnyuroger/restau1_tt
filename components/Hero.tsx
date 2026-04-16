"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero.png"
          alt="La Bella Cucina restaurant hero"
          fill
          priority
          className="object-cover"
          quality={90}
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0f0a]/70 via-[#1a0f0a]/40 to-[#1a0f0a]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a0f0a]/60 via-transparent to-[#1a0f0a]/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[#e8671a] text-sm uppercase tracking-[0.25em] font-semibold mb-4"
        >
          ✦ Fine Dining Experience ✦
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Delicious Meals,{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e8671a] to-[#f5a623]">
            Crafted
          </span>{" "}
          <br className="hidden sm:block" />
          with Passion
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-white/75 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
        >
          From farm-fresh ingredients to expert culinary artistry — every dish
          at La Bella Cucina tells a story of flavor, tradition, and love.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            id="hero-view-menu-btn"
            onClick={() => scrollTo("#menu")}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-[#e8671a] to-[#c0392b] text-white font-semibold text-base hover:shadow-xl hover:shadow-orange-700/40 hover:scale-105 transition-all duration-300 min-w-[160px]"
          >
            View Menu
          </button>
          <button
            id="hero-order-btn"
            onClick={() => scrollTo("#contact")}
            className="px-8 py-4 rounded-full border-2 border-white/40 text-white font-semibold text-base hover:bg-white/10 hover:border-white/70 hover:scale-105 transition-all duration-300 min-w-[160px] backdrop-blur-sm"
          >
            Order Now
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => scrollTo("#about")}
        >
          <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border-2 border-white/30 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-white/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
