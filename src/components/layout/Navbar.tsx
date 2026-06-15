"use client";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const ids = NAV_LINKS.map((l) => l.href.replace("#", ""));
      let cur = "hero";
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 100) cur = id;
      });
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href: string) => {
    document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-[#FAF9F7]/95 backdrop-blur-lg border-b border-[#E8E4DF]" : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* Wordmark */}
            <button onClick={() => go("#hero")} className="flex flex-col items-start">
              <span className={`font-serif text-sm font-light tracking-widest transition-colors ${scrolled ? "text-[#111]" : "text-white"}`}>
                RAUNAK PARADISE
              </span>
              <span className={`text-[9px] tracking-[0.5em] uppercase transition-colors ${scrolled ? "text-[#C9A052]" : "text-[#C9A052]"}`}>
                CHS
              </span>
            </button>

            {/* Desktop links */}
            <ul className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => go(l.href)}
                    className={`text-[10px] tracking-[0.3em] uppercase transition-colors duration-200 ${
                      active === l.href.replace("#", "")
                        ? scrolled ? "text-[#111]" : "text-white"
                        : scrolled ? "text-[#999] hover:text-[#111]" : "text-white/50 hover:text-white"
                    }`}
                  >
                    {l.label}
                    {active === l.href.replace("#", "") && (
                      <div className="w-full h-px bg-[#C9A052] mt-0.5" />
                    )}
                  </button>
                </li>
              ))}
            </ul>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`md:hidden flex flex-col gap-1.5 ${scrolled ? "text-[#111]" : "text-white"}`}
              aria-label="Menu"
            >
              <span className={`block w-5 h-px bg-current transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-5 h-px bg-current transition-all ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-5 h-px bg-current transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-400 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-black/40" onClick={() => setMenuOpen(false)} />
        <div
          className={`absolute top-0 right-0 h-full w-72 bg-[#FAF9F7] transition-transform duration-400 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="p-8 pt-24">
            <div className="font-serif text-lg font-light text-[#111] tracking-widest mb-1">RAUNAK PARADISE</div>
            <div className="text-[9px] text-[#C9A052] tracking-[0.5em] uppercase mb-10">CHS · THANE WEST</div>
            <ul className="space-y-1">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => go(l.href)}
                    className="w-full text-left py-3 text-xs tracking-[0.3em] uppercase text-[#555] hover:text-[#111] border-b border-[#EEE] transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
