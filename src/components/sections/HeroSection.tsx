"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ZOOM_STAGES = [
  {
    label: "Earth",
    bgImage: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=1600&q=90",
    scale: 1,
    opacity: 1,
  },
  {
    label: "India",
    bgImage: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1600&q=90",
    scale: 1,
    opacity: 1,
  },
  {
    label: "Maharashtra",
    bgImage: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=1600&q=90",
    scale: 1,
    opacity: 1,
  },
  {
    label: "Thane",
    bgImage: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1600&q=90",
    scale: 1,
    opacity: 1,
  },
  {
    label: "Raunak Paradise",
    bgImage: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1600&q=90",
    scale: 1,
    opacity: 1,
  },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const stagesRef = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=400%",
          scrub: 1.5,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Stage transitions: each stage zooms in and fades to next
      stagesRef.current.forEach((stage, i) => {
        if (!stage) return;
        const next = stagesRef.current[i + 1];

        if (i === 0) {
          // Initial state: show first stage
          gsap.set(stage, { opacity: 1, scale: 1 });
        }

        // Zoom current stage and fade it out while bringing in next
        tl.to(stage, { scale: 1.8, opacity: 0, duration: 1, ease: "power2.inOut" }, i);

        if (next) {
          gsap.set(next, { opacity: 0, scale: 1.2 });
          tl.to(next, { opacity: 1, scale: 1, duration: 1, ease: "power2.inOut" }, i + 0.5);
        }
      });

      // Reveal title after all stages complete
      tl.to(
        titleRef.current,
        { opacity: 1, y: 0, duration: 1.5, ease: "power3.out" },
        ZOOM_STAGES.length - 0.5
      );

      // Animate progress bar label
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=400%",
        scrub: true,
        onUpdate: (self) => {
          const stageIndex = Math.min(
            Math.floor(self.progress * ZOOM_STAGES.length),
            ZOOM_STAGES.length - 1
          );
          if (labelRef.current) {
            labelRef.current.textContent = ZOOM_STAGES[stageIndex].label;
          }
          if (progressBarRef.current) {
            progressBarRef.current.style.width = `${self.progress * 100}%`;
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-[#0A0A14]"
    >
      {/* Zoom Stages */}
      {ZOOM_STAGES.map((stage, i) => (
        <div
          key={i}
          ref={(el) => { stagesRef.current[i] = el; }}
          className="absolute inset-0 will-change-transform"
          style={{ opacity: i === 0 ? 1 : 0, zIndex: i === 0 ? 2 : 1 }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${stage.bgImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/60" />
        </div>
      ))}

      {/* Zoom location label + progress */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3">
        <div
          ref={labelRef}
          className="text-white/70 text-xs tracking-[0.3em] uppercase font-light transition-all duration-300"
        >
          Earth
        </div>
        <div className="w-48 h-0.5 bg-white/20 rounded-full overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full bg-gradient-to-r from-[#C9A052] to-[#F0C672] rounded-full transition-none"
            style={{ width: "0%" }}
          />
        </div>
        <div className="text-white/40 text-[10px] tracking-widest">
          ZOOMING IN
        </div>
      </div>

      {/* Hero Title — reveals at end of scroll */}
      <div
        ref={titleRef}
        className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center px-6 opacity-0 translate-y-8"
      >
        {/* Decorative line */}
        <div className="flex items-center gap-4 mb-6">
          <div className="h-px w-12 bg-[#C9A052]" />
          <span className="text-[#C9A052] text-xs tracking-[0.4em] uppercase">
            Est. 2009 · Thane, Maharashtra
          </span>
          <div className="h-px w-12 bg-[#C9A052]" />
        </div>

        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-none mb-4 drop-shadow-2xl">
          Raunak Paradise
        </h1>
        <div className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#C9A052] mb-6 drop-shadow-xl">
          CHS
        </div>
        <p className="text-white/80 text-base sm:text-lg md:text-xl font-light tracking-wide max-w-xl mb-10">
          Where Community Meets Smart Living
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={() => {
              const el = document.getElementById("about");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3 rounded-full bg-gradient-to-r from-[#C9A052] to-[#B8962E] text-white font-semibold text-sm tracking-wide shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Discover Our Society
          </button>
          <button
            onClick={() => {
              const el = document.getElementById("gallery");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3 rounded-full border border-white/40 text-white font-medium text-sm tracking-wide hover:bg-white/10 hover:border-white/70 transition-all duration-300"
          >
            View Gallery
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <div className="text-white/50 text-[10px] tracking-[0.3em] uppercase">
          Scroll to Explore
        </div>
        <div className="w-5 h-8 rounded-full border border-white/30 flex justify-center pt-1.5">
          <div className="w-0.5 h-2 bg-white/60 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
