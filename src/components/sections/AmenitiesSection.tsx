"use client";
import { motion } from "framer-motion";
import { AMENITIES } from "@/lib/constants";

function AmenityCard({ amenity }: { amenity: (typeof AMENITIES)[0] }) {
  return (
    <div className="flex-none w-72 mx-6 group cursor-default">
      {/* Icon */}
      <div className="text-3xl mb-5 group-hover:scale-110 transition-transform duration-300">
        {amenity.icon}
      </div>
      {/* Title */}
      <h3 className="font-serif text-lg font-light text-[#111] mb-2 group-hover:text-[#C9A052] transition-colors">
        {amenity.title}
      </h3>
      {/* Divider */}
      <div className="w-8 h-px bg-[#C9A052] mb-3 group-hover:w-16 transition-all duration-400" />
      {/* Description */}
      <p className="text-sm text-[#888] leading-relaxed font-light">
        {amenity.description}
      </p>
    </div>
  );
}

// Single duplication for seamless loop
const LOOPED = [...AMENITIES, ...AMENITIES];

export default function AmenitiesSection() {
  return (
    <section id="amenities" className="py-24 lg:py-32 bg-[#FAF9F7] overflow-hidden">
      <div className="w-full h-px bg-[#E8E4DF] mb-24" />

      {/* Header */}
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[#C9A052] text-[10px] tracking-[0.5em] uppercase mb-6">
            Amenities
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#111] leading-snug">
            Life Made
            <br />
            <span className="italic font-light text-[#888]">Beautiful.</span>
          </h2>
        </motion.div>
      </div>

      {/* Single slow marquee */}
      <div className="relative overflow-hidden">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#FAF9F7] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#FAF9F7] to-transparent z-10 pointer-events-none" />

        <div
          className="flex"
          style={{
            animation: "marqueeLeft 50s linear infinite",
            width: "max-content",
          }}
        >
          {LOOPED.map((amenity, i) => (
            <AmenityCard key={i} amenity={amenity} />
          ))}
        </div>
      </div>

      <div className="w-full h-px bg-[#E8E4DF] mt-24" />
    </section>
  );
}
