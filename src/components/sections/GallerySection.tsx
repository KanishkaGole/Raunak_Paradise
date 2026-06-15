"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GALLERY_IMAGES } from "@/lib/constants";

const CATEGORIES = ["All", "Building", "Amenities"];

export default function GallerySection() {
  const [filter, setFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = filter === "All" ? GALLERY_IMAGES : GALLERY_IMAGES.filter((img) => img.category === filter);

  const closeLightbox = () => setLightboxIndex(null);
  const prev = () => setLightboxIndex((i) => i !== null ? (i - 1 + filtered.length) % filtered.length : 0);
  const next = () => setLightboxIndex((i) => i !== null ? (i + 1) % filtered.length : 0);

  return (
    <section id="gallery" className="bg-[#F5F2EE] py-24 lg:py-32 overflow-hidden">
      <div className="w-full h-px bg-[#E8E4DF] mb-24" />

      {/* Header */}
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-8"
        >
          <div>
            <p className="text-[#C9A052] text-[10px] tracking-[0.5em] uppercase mb-5">
              Memories &amp; Moments
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#111] leading-snug">
              Our Gallery
            </h2>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2 sm:justify-end">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 text-[10px] tracking-[0.3em] uppercase transition-all duration-200 ${
                  filter === cat
                    ? "bg-[#111] text-white"
                    : "text-[#999] border border-[#DDD] hover:border-[#999] hover:text-[#555]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Masonry Grid */}
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
          <AnimatePresence>
            {filtered.map((img, i) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="break-inside-avoid mb-5 relative group cursor-pointer overflow-hidden"
                onClick={() => setLightboxIndex(i)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-400 flex items-end">
                  <div className="p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-[10px] text-white/70 tracking-widest uppercase mb-1">{img.category}</p>
                    <p className="text-white text-sm font-light">{img.alt}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <div className="w-full h-px bg-[#E8E4DF] mt-24" />

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/96 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-6 text-white/40 hover:text-white text-4xl font-light transition-colors z-10">
              ‹
            </button>
            <button onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-6 text-white/40 hover:text-white text-4xl font-light transition-colors z-10">
              ›
            </button>
            <button onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/40 hover:text-white text-2xl font-light z-10">
              ×
            </button>

            <motion.img
              key={lightboxIndex}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={filtered[lightboxIndex].src.replace("w=800", "w=1400")}
              alt={filtered[lightboxIndex].alt}
              className="max-h-[85vh] max-w-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/30 text-xs tracking-widest">
              {lightboxIndex + 1} / {filtered.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
