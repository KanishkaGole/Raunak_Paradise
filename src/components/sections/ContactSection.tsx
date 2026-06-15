"use client";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/lib/constants";

const QUICK_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Committee", href: "#committee" },
  { label: "Contact", href: "#contact" },
];

export default function ContactSection() {
  const scrollTo = (href: string) => {
    document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer id="contact" className="bg-[#111111] text-white">
      {/* Top gold line */}
      <div className="h-px bg-[#C9A052]/30" />

      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-16">

          {/* Left — Brand + Contact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-12">
              <p className="text-[#C9A052] text-[10px] tracking-[0.5em] uppercase mb-5">
                Raunak Paradise
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-light text-white leading-snug mb-8">
                Get in Touch.
              </h2>
              <p className="text-white/40 text-sm font-light leading-relaxed max-w-sm">
                We'd love to hear from you. Reach out to the society office
                for any inquiries, suggestions, or assistance.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-[9px] text-white/30 tracking-[0.4em] uppercase mb-2">Address</p>
                <p className="text-white/70 text-sm font-light leading-relaxed">
                  Pokharan Road No. 2, Kokanipada<br />
                  Thane West, Maharashtra 400601
                </p>
              </div>
              <div>
                <p className="text-[9px] text-white/30 tracking-[0.4em] uppercase mb-2">Email</p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-[#C9A052] text-sm font-light hover:text-white transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div>
                <p className="text-[9px] text-white/30 tracking-[0.4em] uppercase mb-2">Phone</p>
                <p className="text-white/30 text-sm font-light italic">To be updated</p>
              </div>
            </div>

            {/* Nav Links */}
            <div className="mt-12 pt-10 border-t border-white/10">
              <p className="text-[9px] text-white/30 tracking-[0.4em] uppercase mb-5">Navigation</p>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {QUICK_LINKS.map((l) => (
                  <button
                    key={l.href}
                    onClick={() => scrollTo(l.href)}
                    className="text-xs text-white/40 hover:text-white transition-colors tracking-wide"
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative overflow-hidden"
            style={{ minHeight: "380px" }}
          >
            <p className="text-[9px] text-white/30 tracking-[0.4em] uppercase mb-4">Location</p>
            <div className="overflow-hidden" style={{ height: "360px" }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.876213977282!2d72.96551611490174!3d19.21831718699082!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b8e001d79875%3A0x1c25c9f2a9a1b2c3!2sRaunak%20Paradise%20CHS%2C%20Pokharan%20Road%20No.%202%2C%20Thane%20West!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(30%) contrast(1.05)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Raunak Paradise CHS Location"
              />
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="pt-10 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs tracking-wide">
            © {new Date().getFullYear()} Raunak Paradise CHS. All rights reserved.
          </p>
          <p className="text-white/20 text-xs">
            Thane West, Maharashtra, India
          </p>
        </div>
      </div>
    </footer>
  );
}
