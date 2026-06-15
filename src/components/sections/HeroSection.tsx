"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Properly located satellite images zooming into Raunak Paradise, Thane
// Coordinates: 19.222451, 72.958514 (Pokharan Rd No.2, Upvan, Thane West)
const ZOOM_STAGES = [
  {
    label: "Earth",
    src: "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg",
    objectFit: "cover",
    objectPosition: "center",
  },
  {
    label: "India",
    // ArcGIS World Imagery — India bounding box
    src: "https://server.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer/export?bbox=65,8,85,30&bboxSR=4326&size=1400,900&format=jpg&f=image",
    objectFit: "cover",
    objectPosition: "center",
  },
  {
    label: "Maharashtra",
    // ArcGIS — Thane / Mumbai Metro region
    src: "https://server.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer/export?bbox=72.4,18.7,73.6,19.8&bboxSR=4326&size=1400,900&format=jpg&f=image",
    objectFit: "cover",
    objectPosition: "center",
  },
  {
    label: "Thane West",
    // ArcGIS — Zoomed to Thane / Pokharan Road area
    src: "https://server.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer/export?bbox=72.93,19.18,73.00,19.27&bboxSR=4326&size=1400,900&format=jpg&f=image",
    objectFit: "cover",
    objectPosition: "center",
  },
  {
    label: "Upvan, Thane",
    // ArcGIS — Very tight on Upvan Lake area where Raunak Paradise sits
    src: "https://server.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer/export?bbox=72.950,19.215,72.968,19.232&bboxSR=4326&size=1400,900&format=jpg&f=image",
    objectFit: "cover",
    objectPosition: "center",
  },
  {
    label: "Raunak Paradise",
    // Actual local building photo — day shot, street level
    src: "/assets/images/building-street-2.png",
    objectFit: "cover",
    objectPosition: "center top",
  },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const stagesRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states
      stagesRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.set(el, { opacity: i === 0 ? 1 : 0, scale: i === 0 ? 1 : 1.15 });
      });
      gsap.set(titleRef.current, { opacity: 0, y: 30 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=500%",
          scrub: 2,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(
              Math.floor(self.progress * ZOOM_STAGES.length),
              ZOOM_STAGES.length - 1
            );
            if (labelRef.current) labelRef.current.textContent = ZOOM_STAGES[idx].label;
            if (progressRef.current) progressRef.current.style.width = `${self.progress * 100}%`;
          },
        },
      });

      // Each stage: zoom current out + fade in next
      for (let i = 0; i < ZOOM_STAGES.length - 1; i++) {
        const cur = stagesRef.current[i];
        const nxt = stagesRef.current[i + 1];
        tl.to(cur, { scale: 1.3, opacity: 0, duration: 1, ease: "power2.inOut" }, i);
        tl.to(nxt, { scale: 1, opacity: 1, duration: 1, ease: "power2.inOut" }, i + 0.5);
      }

      // Reveal title after final stage
      tl.to(titleRef.current, { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }, ZOOM_STAGES.length - 0.8);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-black"
    >
      {/* Zoom stages */}
      {ZOOM_STAGES.map((stage, i) => (
        <div
          key={i}
          ref={(el) => { stagesRef.current[i] = el; }}
          className="absolute inset-0 will-change-transform"
          style={{ zIndex: i + 1 }}
        >
          <img
            src={stage.src}
            alt={stage.label}
            className="absolute inset-0 w-full h-full"
            style={{ objectFit: stage.objectFit as "cover", objectPosition: stage.objectPosition }}
          />
          {/* Dark vignette */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/50" />
        </div>
      ))}

      {/* Hero Title — final reveal */}
      <div
        ref={titleRef}
        className="absolute inset-0 flex flex-col items-center justify-center z-30 text-center px-6"
      >
        <p className="text-[#C9A052] text-[10px] md:text-xs tracking-[0.5em] uppercase mb-6 font-light">
          Pokharan Road No. 2 · Thane West · Maharashtra
        </p>
        <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl font-light text-white leading-none mb-3 tracking-tight">
          Raunak Paradise
        </h1>
        <p className="font-serif text-xl sm:text-2xl text-[#C9A052] font-light mb-10 tracking-widest">
          CHS
        </p>
        <p className="text-white/60 text-sm sm:text-base font-light tracking-[0.2em] uppercase mb-12">
          Where Community Meets Smart Living
        </p>
        <button
          onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
          className="px-10 py-3.5 border border-white/30 text-white text-xs tracking-[0.3em] uppercase font-light hover:bg-white hover:text-black transition-all duration-500"
        >
          Explore
        </button>
      </div>

      {/* Progress indicator — bottom */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-3">
        <div
          ref={labelRef}
          className="text-white/40 text-[9px] tracking-[0.4em] uppercase"
        >
          Earth
        </div>
        <div className="w-32 h-px bg-white/15 overflow-hidden">
          <div ref={progressRef} className="h-full bg-[#C9A052] transition-none" style={{ width: "0%" }} />
        </div>
        <div className="w-px h-8 bg-white/20 animate-pulse" />
      </div>
    </section>
  );
}
