"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { menuItems } from "@/lib/data";

export default function Menu() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="menu" ref={ref} className="relative py-24 px-4 bg-[#1a0f0a]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_#c0392b0d_0%,_transparent_60%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#e8671a]/30 to-transparent" />

      <div className="max-w-7xl mx-auto relative">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center text-[#e8671a] text-sm uppercase tracking-[0.25em] font-semibold mb-4"
        >
          Our Menu
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center text-4xl sm:text-5xl font-bold text-white mb-4"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Popular{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e8671a] to-[#f5a623]">
            Dishes
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center text-white/50 max-w-xl mx-auto mb-14"
        >
          Crafted daily with the finest seasonal ingredients. Each dish is a
          celebration of flavor.
        </motion.p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {menuItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.15 + i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group relative bg-gradient-to-b from-[#2a1a10] to-[#1f1008] rounded-2xl overflow-hidden border border-white/5 hover:border-[#e8671a]/30 hover:shadow-2xl hover:shadow-orange-900/25 transition-all duration-400 cursor-pointer"
            >
              {/* Tag */}
              <span
                className={`absolute top-3 left-3 z-10 px-3 py-1 rounded-full text-xs font-semibold text-white ${item.tagColor}`}
              >
                {item.tag}
              </span>

              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1f1008] via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3
                    className="text-white font-semibold text-lg leading-snug group-hover:text-[#e8671a] transition-colors"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {item.name}
                  </h3>
                  <span className="text-[#e8671a] font-bold text-xl shrink-0">
                    {item.price}
                  </span>
                </div>
                <p className="text-white/55 text-sm leading-relaxed">
                  {item.description}
                </p>

                <button
                  className="mt-4 w-full py-2.5 rounded-xl border border-[#e8671a]/30 text-[#e8671a] text-sm font-medium hover:bg-[#e8671a] hover:text-white transition-all duration-250 group-hover:border-[#e8671a]"
                  aria-label={`Order ${item.name}`}
                >
                  Add to Order
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
