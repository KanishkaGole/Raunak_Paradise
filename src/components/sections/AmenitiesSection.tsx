"use client";
import { motion } from "framer-motion";
import { AMENITIES } from "@/lib/constants";

function AmenityCard({ amenity }: { amenity: (typeof AMENITIES)[0] }) {
  return (
    <div className="group relative flex-none w-72 md:w-80 mx-3 rounded-2xl overflow-hidden border border-white/60 bg-white/70 backdrop-blur-sm shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-400 cursor-default">
      {/* Gradient accent top bar */}
      <div
        className="h-1.5 w-full"
        style={{ background: `linear-gradient(90deg, ${amenity.accent}, ${amenity.accent}88)` }}
      />

      <div className="p-6">
        {/* Icon circle */}
        <div
          className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4 bg-gradient-to-br ${amenity.gradient} group-hover:scale-110 transition-transform duration-300`}
        >
          {amenity.icon}
        </div>

        <h3 className="font-serif text-lg font-bold text-[#1A1A2E] mb-2 group-hover:text-[#1B3A6B] transition-colors">
          {amenity.title}
        </h3>
        <p className="text-sm text-[#5A5A6A] leading-relaxed">{amenity.description}</p>
      </div>

      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity rounded-2xl"
        style={{ background: amenity.accent }}
      />
    </div>
  );
}

// Duplicate amenities for seamless loop
const DUPLICATED = [...AMENITIES, ...AMENITIES, ...AMENITIES];

export default function AmenitiesSection() {
  return (
    <section
      id="amenities"
      className="relative py-20 md:py-28 bg-gradient-to-b from-[#FAF7F2] to-[#F0EBE3] overflow-hidden"
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #1A1A2E 1.5px, transparent 0)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px w-12 bg-[#C9A052]" />
            <span className="text-[#C9A052] text-xs font-medium tracking-[0.4em] uppercase">
              World-Class Amenities
            </span>
            <div className="h-px w-12 bg-[#C9A052]" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1A1A2E] mb-5">
            Life Made{" "}
            <span className="text-[#C9A052]">Beautiful</span>
          </h2>
          <p className="text-[#5A5A6A] text-base sm:text-lg max-w-2xl mx-auto">
            Every corner of Raunak Paradise is thoughtfully designed to elevate your
            everyday experience — from recreation and wellness to security and smart living.
          </p>
        </motion.div>
      </div>

      {/* Marquee Track 1 — left direction */}
      <div className="relative mb-6 overflow-hidden">
        <div
          className="flex"
          style={{
            animation: "marqueeLeft 35s linear infinite",
            width: "max-content",
          }}
        >
          {DUPLICATED.map((amenity, i) => (
            <AmenityCard key={`left-${i}`} amenity={amenity} />
          ))}
        </div>
      </div>

      {/* Marquee Track 2 — right direction (reversed) */}
      <div className="relative overflow-hidden">
        <div
          className="flex"
          style={{
            animation: "marqueeRight 38s linear infinite",
            width: "max-content",
          }}
        >
          {[...DUPLICATED].reverse().map((amenity, i) => (
            <AmenityCard key={`right-${i}`} amenity={amenity} />
          ))}
        </div>
      </div>

      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-r from-[#FAF7F2] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-l from-[#F0EBE3] to-transparent z-10 pointer-events-none" />

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative text-center mt-14 px-4"
      >
        <p className="text-[#6A6A7A] text-sm mb-4">
          9 world-class amenities crafted for every generation
        </p>
        <button
          onClick={() => {
            const el = document.getElementById("gallery");
            el?.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full border-2 border-[#1B3A6B] text-[#1B3A6B] font-semibold text-sm hover:bg-[#1B3A6B] hover:text-white transition-all duration-300 group"
        >
          Explore Gallery
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </motion.div>
    </section>
  );
}
