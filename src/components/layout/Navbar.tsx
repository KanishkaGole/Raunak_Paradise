"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);

      // Track active section
      const sections = NAV_LINKS.map((l) => l.href.replace("#", ""));
      let current = "hero";
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100) current = id;
        }
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#FAF7F2]/90 backdrop-blur-xl shadow-lg border-b border-[#C9A052]/20"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <button
              onClick={() => handleNavClick("#hero")}
              className="flex items-center gap-3 group"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#C9A052] to-[#B8962E] flex items-center justify-center text-white font-bold text-sm shadow-md group-hover:scale-110 transition-transform">
                RP
              </div>
              <div className="hidden sm:block">
                <div
                  className={`font-serif text-sm font-bold leading-tight tracking-wide transition-colors ${
                    scrolled ? "text-[#1A1A2E]" : "text-white"
                  }`}
                >
                  Raunak Paradise
                </div>
                <div
                  className={`text-[10px] tracking-widest uppercase transition-colors ${
                    scrolled ? "text-[#C9A052]" : "text-[#C9A052]"
                  }`}
                >
                  CHS
                </div>
              </div>
            </button>

            {/* Desktop Nav */}
            <ul className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.replace("#", "");
                return (
                  <li key={link.href}>
                    <button
                      onClick={() => handleNavClick(link.href)}
                      className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all duration-200 ${
                        isActive
                          ? "bg-[#C9A052] text-white shadow-sm"
                          : scrolled
                          ? "text-[#1A1A2E] hover:text-[#C9A052]"
                          : "text-white/90 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* CTA Button */}
            <button
              onClick={() => handleNavClick("#contact")}
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-[#C9A052] to-[#B8962E] text-white shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200"
            >
              Contact Us
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                scrolled ? "text-[#1A1A2E]" : "text-white"
              }`}
              aria-label="Toggle menu"
            >
              <div className="w-5 flex flex-col gap-1.5">
                <span
                  className={`block h-0.5 bg-current transition-all ${
                    menuOpen ? "rotate-45 translate-y-2" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 bg-current transition-all ${
                    menuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 bg-current transition-all ${
                    menuOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 h-full w-72 bg-[#FAF7F2] shadow-2xl transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="p-6 pt-20">
            <div className="font-serif text-xl font-bold text-[#1A1A2E] mb-1">
              Raunak Paradise
            </div>
            <div className="text-xs text-[#C9A052] tracking-widest uppercase mb-8">
              Cooperative Housing Society
            </div>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="w-full text-left px-4 py-3 rounded-xl text-[#1A1A2E] font-medium hover:bg-[#C9A052]/10 hover:text-[#C9A052] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-8 p-4 bg-gradient-to-br from-[#1B3A6B] to-[#142D52] rounded-2xl text-white">
              <div className="text-xs text-white/60 mb-1">Get in touch</div>
              <div className="text-sm font-medium">{SITE_CONFIG.email}</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
