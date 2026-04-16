"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "15+", label: "Years of Excellence" },
  { value: "50K+", label: "Happy Guests" },
  { value: "3", label: "Award Nominations" },
  { value: "100%", label: "Fresh Ingredients" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="relative py-24 px-4 bg-[#120a06]">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#e8671a]/40 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_#e8671a0d_0%,_transparent_60%)]" />

      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center text-[#e8671a] text-sm uppercase tracking-[0.25em] font-semibold mb-4"
        >
          Our Story
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center text-4xl sm:text-5xl font-bold text-white mb-16"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          A Tradition of{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e8671a] to-[#f5a623]">
            Excellence
          </span>
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="text-white/75 text-lg leading-relaxed mb-6">
              Founded in 2009, <strong className="text-[#e8671a]">La Bella Cucina</strong> was born from a
              simple dream: to bring the warmth of a family kitchen to every
              dining table. Chef Marco DeLuca, inspired by years of training
              across Italy and France, returned home with a vision of food that
              nourishes both body and soul.
            </p>
            <p className="text-white/65 text-base leading-relaxed mb-8">
              Every dish on our menu is a careful balance of tradition and
              innovation. We source only the finest seasonal ingredients from
              local farms, and every sauce, pasta, and dessert is prepared fresh
              in-house each morning. We believe great food deserves great
              company — and that&apos;s exactly what you&apos;ll find here.
            </p>

            <div className="flex flex-wrap gap-3">
              {["Farm-to-Table", "Homemade Pasta", "Wine Cellar", "Private Dining"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 rounded-full text-sm border border-[#e8671a]/40 text-[#e8671a] bg-[#e8671a]/10"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Stats side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="grid grid-cols-2 gap-5"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="bg-gradient-to-br from-[#2a1a10] to-[#1a0f0a] border border-[#e8671a]/20 rounded-2xl p-6 hover:border-[#e8671a]/50 hover:shadow-lg hover:shadow-orange-900/20 transition-all duration-300"
              >
                <p
                  className="text-4xl font-bold text-[#e8671a] mb-1"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {stat.value}
                </p>
                <p className="text-white/60 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
