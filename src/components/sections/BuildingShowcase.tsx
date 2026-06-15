"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { STATS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

// Best daytime street-level shot of the building (Pokharan Rd No.2 facade)
const BUILDING_IMAGE = "/assets/images/building-street-2.png";

export default function BuildingShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imgRef.current, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="bg-[#FAF9F7]">
      <div className="w-full h-px bg-[#E8E4DF]" />

      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <p className="text-[#C9A052] text-[10px] tracking-[0.5em] uppercase mb-6">
              About Us
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#111111] leading-snug mb-8">
              A Community
              <br />Built on Trust.
            </h2>
            <p className="text-[#666] text-base leading-8 font-light mb-6 max-w-md">
              A 15-storey landmark in Thane's most prime Upvan Lake location —
              Raunak Paradise CHS is home to 111 families who live, celebrate,
              and grow together. Over 15 years of shared heritage, now
              embracing smart living with a truly scenic backdrop.
            </p>

            <div className="flex items-center gap-2 text-sm text-[#888] mb-12">
              <span>📍</span>
              <span className="font-light tracking-wide">
                Pokharan Road No. 2, Upvan, Thane West — 400601
              </span>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-x-10 gap-y-8">
              {STATS.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                >
                  <div className="font-serif text-4xl font-light text-[#111] mb-1">
                    <AnimatedCounter end={s.value} suffix={s.suffix} />
                  </div>
                  <div className="text-[10px] text-[#999] tracking-[0.35em] uppercase">
                    {s.label}
                  </div>
                  <div className="w-8 h-px bg-[#C9A052] mt-3" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Building Photo (real, local) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative h-[520px] lg:h-[680px] overflow-hidden"
          >
            <div ref={imgRef} className="absolute inset-0 scale-110 will-change-transform">
              <img
                src={BUILDING_IMAGE}
                alt="Raunak Paradise Building — Pokharan Road No. 2, Thane West"
                className="w-full h-full object-cover object-center"
              />
            </div>
            {/* Subtle bottom vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#111]/20 via-transparent to-transparent pointer-events-none" />
          </motion.div>

        </div>
      </div>

      <div className="w-full h-px bg-[#E8E4DF]" />
    </section>
  );
}
