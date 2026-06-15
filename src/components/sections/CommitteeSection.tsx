"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import { COMMITTEE_MEMBERS } from "@/lib/constants";

function MemberCard({ member, index }: { member: (typeof COMMITTEE_MEMBERS)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07, duration: 0.6 }}
      className="flex-none w-56 group"
    >
      {/* Avatar */}
      <div className="relative w-full aspect-[3/4] overflow-hidden mb-5 bg-[#EEE9E2]">
        <img
          src={member.avatar}
          alt={member.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            const t = e.target as HTMLImageElement;
            t.style.display = "none";
            t.parentElement!.classList.add("flex","items-center","justify-center");
          }}
        />
        {/* Initials fallback rendered behind image */}
        <div className="absolute inset-0 flex items-center justify-center font-serif text-3xl text-[#AAA] font-light -z-10">
          {member.name
            .split(" ")
            .filter((w) => !["Mr.", "Mrs.", "Ms."].includes(w))
            .map((w) => w[0])
            .slice(0, 2)
            .join("")}
        </div>
      </div>

      {/* Info */}
      <p className="text-[#C9A052] text-[9px] tracking-[0.4em] uppercase mb-1">
        {member.role}
      </p>
      <h3 className="font-serif text-base font-light text-[#111] leading-snug mb-2">
        {member.name}
      </h3>
      <div className="w-6 h-px bg-[#C9A052] group-hover:w-12 transition-all duration-300" />
    </motion.div>
  );
}

export default function CommitteeSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section id="committee" className="bg-[#FAF9F7] py-24 lg:py-32 overflow-hidden">
      <div className="w-full h-px bg-[#E8E4DF] mb-24" />

      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="text-[#C9A052] text-[10px] tracking-[0.5em] uppercase mb-6">
            Leadership
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#111] leading-snug max-w-sm">
            Your
            <br />
            Committee.
          </h2>
        </motion.div>

        {/* Horizontal scroll */}
        <div className="relative">
          {/* Scroll buttons */}
          <button
            onClick={() => scrollRef.current?.scrollBy({ left: -280, behavior: "smooth" })}
            className="hidden md:flex absolute -left-10 top-1/3 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center text-[#999] hover:text-[#111] text-2xl transition-colors"
          >
            ‹
          </button>
          <button
            onClick={() => scrollRef.current?.scrollBy({ left: 280, behavior: "smooth" })}
            className="hidden md:flex absolute -right-10 top-1/3 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center text-[#999] hover:text-[#111] text-2xl transition-colors"
          >
            ›
          </button>

          <div
            ref={scrollRef}
            className="flex gap-10 overflow-x-auto pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {COMMITTEE_MEMBERS.map((m, i) => (
              <MemberCard key={m.id} member={m} index={i} />
            ))}
          </div>
        </div>

        {/* Scroll hint */}
        <p className="text-[#BBB] text-[10px] tracking-[0.3em] uppercase mt-8 text-right">
          Scroll to see all →
        </p>
      </div>

      <div className="w-full h-px bg-[#E8E4DF] mt-24" />
    </section>
  );
}
