"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Menu, X } from "lucide-react";

const navLinks = [
  { href: "#generator", label: "Generate" },
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass-card border-b border-white/5 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-aurora-teal to-aurora-blue flex items-center justify-center shadow-glow-sm">
                <Compass size={16} className="text-ink-950" strokeWidth={2.5} />
              </div>
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-aurora-teal to-aurora-blue blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
            </div>
            <span
              className="font-display text-xl font-semibold tracking-wide text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Voyager
              <span className="gradient-text ml-0.5">AI</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-white/50 hover:text-white/90 transition-colors duration-200 tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#generator"
            className="hidden md:inline-flex btn-primary px-5 py-2.5 rounded-xl text-sm relative z-10"
          >
            <span className="relative z-10">Start Planning</span>
          </a>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white/60 hover:text-white transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-[60px] left-0 right-0 z-40 glass-card border-b border-white/5 px-6 py-4 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm text-white/60 hover:text-white transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#generator"
              onClick={() => setMobileOpen(false)}
              className="btn-primary px-5 py-2.5 rounded-xl text-sm text-center relative z-10"
            >
              <span className="relative z-10">Start Planning</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
