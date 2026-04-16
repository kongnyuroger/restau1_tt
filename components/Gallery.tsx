"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { galleryImages } from "@/lib/data";

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const slides = galleryImages.map((img) => ({ src: img.src }));

  return (
    <section id="gallery" ref={ref} className="relative py-24 px-4 bg-[#120a06]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#e8671a]/30 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#e8671a08_0%,_transparent_60%)]" />

      <div className="max-w-7xl mx-auto relative">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center text-[#e8671a] text-sm uppercase tracking-[0.25em] font-semibold mb-4"
        >
          Gallery
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center text-4xl sm:text-5xl font-bold text-white mb-14"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          A Feast for the{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e8671a] to-[#f5a623]">
            Eyes
          </span>
        </motion.h2>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}
              whileHover={{ scale: 1.03 }}
              onClick={() => setLightboxIndex(i)}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group shadow-lg ${
                i === 0 ? "col-span-2 row-span-2 h-80 sm:h-96" : "h-44 sm:h-52"
              }`}
              id={`gallery-item-${i}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 640px) 50vw, 33vw"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f0a]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white text-sm font-medium">{img.alt}</span>
              </div>
              {/* Zoom icon */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/20 backdrop-blur-sm rounded-full p-2">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        index={lightboxIndex}
        slides={slides}
        styles={{
          container: { backgroundColor: "rgba(26, 15, 10, 0.97)" },
        }}
      />
    </section>
  );
}
