"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export default function VideoSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 60%",
        onEnter: () => {
          videoRef.current?.play().catch(() => {});
        },
        onLeave: () => {
          videoRef.current?.pause();
        },
        onEnterBack: () => {
          videoRef.current?.play().catch(() => {});
        },
        onLeaveBack: () => {
          videoRef.current?.pause();
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="video"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-[#0A0A14]"
    >
      {/* Video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover opacity-50"
        muted
        loop
        playsInline
        preload="none"
        poster="https://images.unsplash.com/photo-1532417344469-368f9ae6d187?w=1600&q=80"
      >
        {/* Placeholder: Replace with actual society video */}
        <source
          src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
          type="video/mp4"
        />
      </video>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A14]/70 via-[#0A0A14]/30 to-[#0A0A14]/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A14]/40 via-transparent to-[#0A0A14]/40" />

      {/* Grain texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="h-px w-16 bg-[#C9A052]/60" />
          <span className="text-[#C9A052] text-xs tracking-[0.4em] uppercase">
            Our Community
          </span>
          <div className="h-px w-16 bg-[#C9A052]/60" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-8"
        >
          More Than A Society.
          <br />
          <span className="text-[#C9A052]">A Community.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-white/70 text-base sm:text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-12"
        >
          From vibrant Ganesh festivals to morning yoga sessions, from children's
          sports events to Nana Nani gatherings — every day at Raunak Paradise is a
          celebration of life together.
        </motion.p>

        {/* Activity Chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="flex flex-wrap justify-center gap-2 md:gap-3"
        >
          {[
            "🎭 Cultural Programs",
            "🏏 Sports Events",
            "🎊 Society Festivals",
            "🧘 Wellness Classes",
            "👴 Senior Activities",
            "🌟 Children Events",
          ].map((chip, i) => (
            <span
              key={i}
              className="px-4 py-2 rounded-full text-xs md:text-sm font-medium text-white border border-white/20 bg-white/10 backdrop-blur-sm hover:bg-[#C9A052]/20 hover:border-[#C9A052]/40 transition-all cursor-default"
            >
              {chip}
            </span>
          ))}
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-16 flex flex-col items-center gap-2"
        >
          <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent" />
        </motion.div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-8 left-8 w-20 h-20 border-l-2 border-t-2 border-[#C9A052]/30 rounded-tl-xl" />
      <div className="absolute top-8 right-8 w-20 h-20 border-r-2 border-t-2 border-[#C9A052]/30 rounded-tr-xl" />
      <div className="absolute bottom-8 left-8 w-20 h-20 border-l-2 border-b-2 border-[#C9A052]/30 rounded-bl-xl" />
      <div className="absolute bottom-8 right-8 w-20 h-20 border-r-2 border-b-2 border-[#C9A052]/30 rounded-br-xl" />
    </section>
  );
}
