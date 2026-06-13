"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { STATS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export default function BuildingShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax on the building image
      gsap.to(imageRef.current, {
        yPercent: -15,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Text reveal
      gsap.fromTo(
        textRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    { icon: "🏘️", text: "Cooperative Housing Society" },
    { icon: "🤝", text: "Community Living" },
    { icon: "📱", text: "Smart Society Initiatives" },
    { icon: "🔒", text: "Safe & Secure Environment" },
    { icon: "👨‍👩‍👧", text: "Family-Centric Development" },
    { icon: "🌿", text: "Green & Sustainable" },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#FAF7F2] overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #1A1A2E 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left – Text */}
          <div ref={textRef} className="relative">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-[#C9A052]" />
              <span className="text-[#C9A052] text-xs font-medium tracking-[0.35em] uppercase">
                About Us
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1A1A2E] leading-tight mb-6">
              A Landmark of{" "}
              <span className="text-[#C9A052]">Community</span>{" "}
              &amp; Trust
            </h2>

            <p className="text-[#4A4A5A] text-base sm:text-lg leading-relaxed mb-8">
              Nestled in the heart of Thane West on Pokharan Road No. 2, Raunak
              Paradise CHS is more than a residential society — it is a vibrant
              community of families who live, celebrate, and grow together. With
              over 15 years of proud heritage, we are now embracing smart
              technology to build an even better tomorrow.
            </p>

            {/* Location badge */}
            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#1B3A6B]/8 border border-[#1B3A6B]/15 mb-8">
              <span className="text-xl">📍</span>
              <div>
                <div className="text-xs text-[#1B3A6B]/60 uppercase tracking-widest">
                  Prime Location
                </div>
                <div className="text-sm font-semibold text-[#1B3A6B]">
                  Pokharan Road No. 2, Thane West, 400601
                </div>
              </div>
            </div>

            {/* Features grid */}
            <div className="grid grid-cols-2 gap-3 mb-10">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-[#E8E0D5] shadow-sm hover:shadow-md hover:border-[#C9A052]/30 transition-all group"
                >
                  <span className="text-lg group-hover:scale-110 transition-transform">
                    {f.icon}
                  </span>
                  <span className="text-sm text-[#3A3A4A] font-medium">
                    {f.text}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={() => {
                const el = document.getElementById("amenities");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1B3A6B] text-white font-semibold text-sm hover:bg-[#142D52] hover:shadow-xl transition-all duration-300 group"
            >
              Explore Amenities
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>

          {/* Right – Building Image */}
          <div className="relative h-[500px] lg:h-[680px] rounded-3xl overflow-hidden shadow-2xl">
            <div
              ref={imageRef}
              className="absolute inset-0 scale-110 will-change-transform"
            >
              <img
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&q=90"
                alt="Raunak Paradise Building"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A14]/60 via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/20 via-transparent to-transparent" />

            {/* Society badge */}
            <div className="absolute top-6 left-6 px-4 py-2 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-medium tracking-wide">
              🏆 Award-Winning Community
            </div>

            {/* Bottom info bar */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#0A0A14] to-transparent">
              <div className="text-white font-serif text-xl mb-1">
                Raunak Paradise CHS
              </div>
              <div className="text-white/60 text-sm">
                Thane West, Maharashtra 400601
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="mt-16 lg:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className="relative p-6 md:p-8 rounded-2xl bg-white border border-[#E8E0D5] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center group overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#C9A052] to-[#B8962E] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="font-serif text-3xl md:text-4xl font-bold text-[#1B3A6B] mb-1">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm text-[#6A6A7A] font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
