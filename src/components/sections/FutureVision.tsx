"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FUTURE_ROADMAP } from "@/lib/constants";

function TimelineItem({
  item,
  index,
}: {
  item: (typeof FUTURE_ROADMAP)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const isLeft = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`relative flex items-center gap-6 md:gap-10 ${
        isLeft ? "flex-row" : "flex-row-reverse"
      } mb-12 md:mb-16`}
    >
      {/* Content Card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="flex-1 max-w-md"
      >
        <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-[#E8E0D5] group hover:-translate-y-1">
          {/* Phase badge */}
          <div className="flex items-center gap-3 mb-4">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-none"
              style={{ backgroundColor: `${item.color}15` }}
            >
              {item.icon}
            </div>
            <div>
              <div
                className="text-xs font-bold tracking-widest uppercase"
                style={{ color: item.color }}
              >
                {item.phase}
              </div>
              <div className="font-serif text-lg font-bold text-[#1A1A2E] group-hover:text-[#1B3A6B] transition-colors">
                {item.title}
              </div>
            </div>
          </div>

          {/* Module list */}
          <ul className="space-y-2">
            {item.items.map((mod, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
                className="flex items-center gap-2.5 text-sm text-[#5A5A6A]"
              >
                <div
                  className="w-1.5 h-1.5 rounded-full flex-none"
                  style={{ backgroundColor: item.color }}
                />
                {mod}
              </motion.li>
            ))}
          </ul>

          {/* Status chip */}
          <div className="mt-4 pt-4 border-t border-[#F0E8DC] flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: item.status === "planning" ? "#C9A052" : "#94A3B8" }}
            />
            <span className="text-xs text-[#8A8A9A] font-medium capitalize">
              {item.status === "planning" ? "In Planning" : "Future Roadmap"}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Center dot + connector */}
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative flex-none flex flex-col items-center z-10"
      >
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center text-white text-xl shadow-lg border-4 border-white"
          style={{ backgroundColor: item.color }}
        >
          {item.icon}
        </div>
        <div className="text-xs font-bold text-center mt-1 w-16 hidden md:block"
          style={{ color: item.color }}>
          {item.phase}
        </div>
      </motion.div>

      {/* Spacer for opposite side */}
      <div className="flex-1 max-w-md hidden md:block" />
    </div>
  );
}

export default function FutureVision() {
  return (
    <section
      id="future"
      className="relative py-20 md:py-28 bg-gradient-to-b from-[#EEE9DF] to-[#FAF7F2] overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#C9A052]/40 to-transparent" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #1A1A2E 1px, transparent 0)`,
          backgroundSize: "28px 28px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px w-12 bg-[#C9A052]" />
            <span className="text-[#C9A052] text-xs font-medium tracking-[0.4em] uppercase">
              Digital Transformation
            </span>
            <div className="h-px w-12 bg-[#C9A052]" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1A1A2E] mb-5">
            The Future of{" "}
            <span className="text-[#C9A052]">Smart Living</span>
          </h2>
          <p className="text-[#5A5A6A] text-base sm:text-lg max-w-2xl mx-auto mb-8">
            Raunak Paradise is embarking on a complete digital transformation — bringing
            technology to every aspect of society management for transparency, efficiency,
            and resident delight.
          </p>

          {/* Feature highlight chips */}
          <div className="flex flex-wrap justify-center gap-2 max-w-xl mx-auto">
            {["Resident Portal", "Smart Payments", "Digital Notices", "Visitor Management", "Society Analytics"].map((f, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-full text-xs font-medium bg-[#1B3A6B]/8 text-[#1B3A6B] border border-[#1B3A6B]/15"
              >
                {f}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#C9A052]/80 via-[#C9A052]/40 to-transparent -translate-x-1/2 hidden md:block" />

          {FUTURE_ROADMAP.map((item, i) => (
            <TimelineItem key={i} item={item} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-12 p-8 rounded-3xl bg-gradient-to-br from-[#1B3A6B] to-[#0D2040] text-white"
        >
          <div className="text-3xl mb-3">🚀</div>
          <h3 className="font-serif text-2xl font-bold mb-3">
            Be Part of the Transformation
          </h3>
          <p className="text-white/70 text-sm max-w-md mx-auto mb-6">
            Raunak Paradise CHS is committed to building a fully digital society platform
            for residents, owners, and the committee — phased over the coming years.
          </p>
          <button
            onClick={() => {
              const el = document.getElementById("contact");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C9A052] text-white font-semibold text-sm hover:bg-[#B8962E] hover:shadow-xl transition-all duration-300 group"
          >
            Get in Touch
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
