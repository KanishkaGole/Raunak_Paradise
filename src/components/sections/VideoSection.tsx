"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

// Actual Raunak Paradise — building illuminated at night (full 15-storey view)
const BG_IMAGE = "/assets/images/building-night.png";

export default function VideoSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 60%",
        onEnter: () => videoRef.current?.play().catch(() => {}),
        onLeave: () => videoRef.current?.pause(),
        onEnterBack: () => videoRef.current?.play().catch(() => {}),
        onLeaveBack: () => videoRef.current?.pause(),
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="video"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-[#0A0A0A]"
    >
      {/* Video (hidden if no actual video, shows poster instead) */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover opacity-0"
        muted
        loop
        playsInline
        preload="none"
      >
        {/* Replace src with actual society video when available */}
      </video>

      {/* Background: actual Raunak Paradise photo */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${BG_IMAGE})` }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-[#C9A052] text-[10px] tracking-[0.5em] uppercase mb-10"
        >
          Our Community
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.1 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-white leading-tight mb-8"
        >
          More Than A Society.
          <br />
          <span className="italic text-white/70">A Community.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-white/50 text-sm sm:text-base font-light leading-relaxed max-w-xl mx-auto mb-14"
        >
          From Ganesh festivals to morning yoga, from children's sports to
          Nana Nani gatherings — every day here is a celebration.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-3"
        >
          {[
            "Cultural Programs",
            "Sports Events",
            "Society Festivals",
            "Wellness Classes",
            "Senior Activities",
            "Children Events",
          ].map((chip) => (
            <span
              key={chip}
              className="px-4 py-1.5 text-[11px] tracking-widest uppercase text-white/50 border border-white/15 hover:border-white/30 hover:text-white/70 transition-colors cursor-default"
            >
              {chip}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
